import { onMounted, onUnmounted, ref } from 'vue'
import lottie from 'lottie-web'
import dragonRefresh from '@/assets/lottie/dragon_refresh.json'

/**
 * 通用下拉刷新（100% 对齐原站 mescroll + dragon_refresh lottie）
 *
 * 原站实测（h5.tuojinchuan.top 首页）：
 *  - 顶部搜索栏固定不动；下拉时其【下方主体内容整体下移】，露出顶部空间
 *  - banner 等内容是被"推下去"的（完整可见），不是被盖住
 *  - logo = lottie「dragon_refresh」：金色龙 100×160，20 帧，上下弹跳不旋转
 *  - 下拉中 goToAndStop(进度×19)；刷新中 loop+play；空闲停第 0 帧
 *
 * 用法：usePullRefresh(loadList, options?)
 *   options.top               logo 容器距顶距离(px)，默认 44（首页搜索栏高度）
 *   options.contentSelector   指定被推下去的主体内容容器选择器，默认自动探测
 * 不改动页面模板；自动找到页面主体内容容器做 translateY。
 */
export function usePullRefresh(refreshFn, options = {}) {
  const THRESHOLD = 64    // 触发刷新的下拉距离(px)
  const MAX_PULL = 130    // 下拉最大距离(px)
  const DAMPING = 0.7     // 阻尼系数
  const TOP = typeof options.top === 'number' ? options.top : 44
  const CONTENT_SELECTOR = options.contentSelector || ''
  const TOTAL_FRAMES = (dragonRefresh.op || 20) - 1

  let startY = 0
  let pulling = false
  let distance = 0
  let indicator = null
  let lottieAnim = null
  let contentEl = null    // 被推下去的主体内容容器
  let contentPrevTransform = ''
  let refreshing = false

  const state = ref('idle')

  // 找到页面主体内容容器：页面根元素下第一个"在文档流中、高度够大"的子元素。
  // 排除 fixed 底部导航、absolute 搜索栏/下载条、纯占位 spacer。
  function findContentEl() {
    const app = document.getElementById('app')
    const root = app && app.firstElementChild
    if (!root) return null
    // 指定了选择器则优先使用（如市场页的内容区 .mk-content）
    if (CONTENT_SELECTOR) {
      const picked = root.querySelector(CONTENT_SELECTOR)
      if (picked) return picked
    }
    for (const el of root.children) {
      const cls = el.className && typeof el.className === 'string' ? el.className : ''
      if (/\b(spacer|bottom-space|toast|tab-bar|navbar|search-bar|download-bar|nav-bar|topbar|mc-header|nt-topbar)\b/.test(cls)) continue
      const cs = getComputedStyle(el)
      if (cs.position === 'fixed' || cs.position === 'absolute') continue
      if (el.clientHeight > 120) return el
    }
    return root
  }

  function ensureIndicator() {
    if (indicator) return
    indicator = document.createElement('div')
    indicator.className = 'u-pr-indicator'
    indicator.setAttribute('data-state', 'idle')  // 创建即空闲：避免 padding 残留露出金龙
    indicator.style.top = `${TOP}px`             // 按页面顶部结构定位（首页 44 / 市场 116）
    const box = document.createElement('div')
    box.className = 'u-pr-lottie'
    indicator.appendChild(box)
    document.body.appendChild(indicator)
    lottieAnim = lottie.loadAnimation({
      container: box,
      renderer: 'svg',
      loop: false,
      autoplay: false,
      animationData: JSON.parse(JSON.stringify(dragonRefresh)),
    })
  }

  // y = 下拉/展开距离；progress = 0..1 决定 lottie 帧
  function setPull(y, progress) {
    if (indicator) indicator.style.height = `${y}px`
    // 主体内容整体下移 —— 原站"内容被推下去"的视觉效果
    if (contentEl) contentEl.style.transform = y > 0 ? `translateY(${y}px)` : contentPrevTransform
    if (lottieAnim && typeof progress === 'number') {
      const f = Math.max(0, Math.min(TOTAL_FRAMES, progress * TOTAL_FRAMES))
      lottieAnim.goToAndStop(f, true)
    }
  }

  function setState(st) {
    state.value = st
    if (indicator) indicator.setAttribute('data-state', st)
  }

  // 回弹收起（未达阈值 / 刷新完成）：恢复过渡后归零并置 idle。
  // 必须 setState('idle')——否则 data-state 停在 pull/release，CSS 的
  // padding-bottom:6px 在 box-sizing:border-box + height:0 下仍撑出 6px 露出金龙。
  function rebound() {
    if (contentEl) contentEl.style.transition = 'transform .25s ease-out'
    if (indicator) indicator.style.transition = 'height .25s ease-out'
    if (lottieAnim) { lottieAnim.loop = false; lottieAnim.goToAndStop(0, true) }
    setState('idle')
    setPull(0, 0)
    distance = 0
  }

  function inTopZone() {
    const y = window.scrollY || document.documentElement.scrollTop || 0
    return y <= 2
  }

  function onTouchStart(e) {
    if (refreshing || !inTopZone()) return
    if (e.touches.length !== 1) return
    startY = e.touches[0].clientY
    pulling = true
    distance = 0
    ensureIndicator()
    contentEl = findContentEl()
    if (contentEl) {
      contentPrevTransform = contentEl.style.transform || ''
      contentEl.style.transition = 'none'   // 跟手，无回弹延迟
    }
    indicator.style.transition = 'none'
    if (lottieAnim) { lottieAnim.loop = false; lottieAnim.goToAndStop(0, true) }
  }

  function onTouchMove(e) {
    if (!pulling || refreshing || e.touches.length !== 1) return
    const dy = e.touches[0].clientY - startY
    if (dy <= 0 || !inTopZone()) {
      if (dy <= 0) {
        pulling = false
        rebound()
      }
      return
    }
    if (e.cancelable) e.preventDefault()
    distance = Math.min(MAX_PULL, dy * DAMPING)
    setPull(distance, distance / MAX_PULL)
    setState(distance >= THRESHOLD ? 'release' : 'pull')
  }

  async function onTouchEnd() {
    if (!pulling) return
    pulling = false
    if (distance >= THRESHOLD) {
      refreshing = true
      setPull(THRESHOLD + 34, 1)
      setState('loading')
      if (lottieAnim) { lottieAnim.loop = true; lottieAnim.goToAndPlay(0, true) }
      try {
        if (typeof refreshFn === 'function') await refreshFn()
      } catch (err) {
        console.warn('[usePullRefresh] refresh error', err)
      }
      await new Promise(r => setTimeout(r, 600))
      // 回弹：恢复过渡后收回
      rebound()
      refreshing = false
    } else {
      rebound()
    }
  }

  onMounted(() => {
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    window.addEventListener('touchcancel', onTouchEnd, { passive: true })
  })

  onUnmounted(() => {
    window.removeEventListener('touchstart', onTouchStart)
    window.removeEventListener('touchmove', onTouchMove)
    window.removeEventListener('touchend', onTouchEnd)
    window.removeEventListener('touchcancel', onTouchEnd)
    if (contentEl) contentEl.style.transform = contentPrevTransform
    if (lottieAnim) { try { lottieAnim.destroy() } catch (e) {} lottieAnim = null }
    if (indicator && indicator.parentNode) indicator.parentNode.removeChild(indicator)
    indicator = null
  })
}
