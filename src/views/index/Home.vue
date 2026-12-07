<template>
  <div class="home-page">
    <!-- 顶部搜索栏（下载条关闭后可见；结构/图标均取自原站） -->
    <div class="search-bar">
      <div class="search-pill" @click="onSearch">
        <img class="search-icon dark-invert" :src="searchIcon" alt="搜索" />
        <span class="search-placeholder">搜索藏品</span>
      </div>
      <img class="bar-icon dark-invert" :src="serviceIcon" alt="客服" @click="onService" />
      <div class="bell-wrap" @click="onBell">
        <img class="bar-icon bell dark-invert" :src="bellIcon" alt="消息" />
      </div>
    </div>

    <!-- 下载APP提示条（覆盖在搜索栏上方，可关闭，与原站行为一致） -->
    <div v-if="showDownloadBar" class="download-bar">
      <span class="dl-text">下载APP应用获得更好体验！</span>
      <span class="dl-btn">下载APP</span>
      <span class="dl-close" @click="showDownloadBar = false">
        <svg viewBox="0 0 12 12" width="12" height="12">
          <path d="M1 1 L11 11 M11 1 L1 11" stroke="#fff" stroke-width="1.6" stroke-linecap="round" />
        </svg>
      </span>
    </div>

    <div class="page-body">
      <!-- 轮播图 -->
      <div class="banner-wrap">
        <div
          v-for="(b, i) in banners"
          :key="b.id"
          class="banner-item"
          :class="{ current: i === bannerIndex }"
        >
          <img class="banner-img" :src="b.image" alt="banner" />
        </div>
        <div class="banner-indicator">
          <span
            v-for="(b, i) in banners"
            :key="i"
            class="indicator-dot"
            :class="{ on: i === bannerIndex }"
          ></span>
        </div>
      </div>

      <!-- 公告栏（对齐塞波岛：48px 高 / #F6F6F6 / 圆角8px / 标签16px加粗#333 / 正文12px#666 / 无右侧图标） -->
      <div class="notice-bar" @click="onNotice">
        <span class="notice-label">公告</span>
        <div class="notice-scroll">
          <transition name="notice-slide">
            <span :key="noticeIndex" class="notice-text">{{ currentNotice }}</span>
          </transition>
        </div>
        <!-- 塞波岛同款"≡"三条杠图标：10×10，深色自动反色 -->
        <img class="notice-more dark-invert" :src="moreIcon" alt="更多" @click.stop="onNoticeMore" />
      </div>

      <!-- 金刚区 -->
      <div class="kingkong">
        <div class="kingkong-inner" ref="kkInner" @scroll="onKkScroll">
          <div
            v-for="m in menus"
            :key="m.name"
            class="kk-item"
            @click="onMenu(m)"
          >
            <img
              class="kk-icon"
              :class="{ 'kk-icon-round': m.name === '邀请好友' }"
              :src="m.image"
              :alt="m.name"
            />
            <span class="kk-name">{{ m.name }}</span>
          </div>
        </div>
        <!-- 横向滑动指示条：对标 iBPro menu-scroll-track/thumb -->
        <div class="menu-scroll-track">
          <span class="menu-scroll-thumb" :style="{ transform: `translateX(${kkThumbOffset}px)` }"></span>
        </div>
      </div>

      <!-- 精彩活动 -->
      <div class="activity-section" v-if="activities.length">
        <h3 class="section-title">精彩活动</h3>
        <div class="activity-scroll">
          <div
            v-for="act in activities"
            :key="act.id"
            class="activity-card"
            @click="onActivity(act)"
          >
            <img class="act-img" :src="act.image" :alt="act.title" />
            <div class="act-info">
              <div class="act-title">{{ act.title }}</div>
              <div class="act-tags">
                <span class="tag tag-gray">合成</span>
                <span class="tag tag-yellow">{{ act.status }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 发现趋势（iBPro 登录态实测：标题 + 横滑图片卡片） -->
      <div class="trend-section">
        <h3 class="trend-title">发现趋势</h3>
        <div class="trend-scroll">
          <div class="trend-list">
            <img
              v-for="c in trendCards"
              :key="c.src"
              class="trend-card"
              :src="c.img"
              :alt="c.name"
            />
          </div>
        </div>
      </div>

      <!-- 商品列表 Tabs -->
      <div class="goods-tabs">
        <span
          v-for="t in goodsTabs"
          :key="t"
          class="goods-tab"
          :class="{ on: goodsTab === t }"
          @click="goodsTab = t"
        >{{ t }}</span>
      </div>

      <div class="goods-table">
        <div class="goods-head">
          <span class="col-name">藏品名称</span>
          <span class="col-status">状态</span>
          <span class="col-price">价格</span>
        </div>

        <div
          v-for="g in goodsList"
          :key="g.id"
          class="goods-row"
          @click="onGoods(g)"
        >
          <div class="goods-name-cell">
            <img class="goods-cover" :src="g.listimg" :alt="g.name" />
            <div class="goods-name-info">
              <div class="goods-name">{{ g.name }}</div>
              <div class="goods-issuer">发行{{ g.total_num }}</div>
            </div>
          </div>
          <div class="goods-status">{{ g.statusText }}</div>
          <div class="goods-price">¥ {{ g.price }}</div>
        </div>

        <div v-if="!goodsList.length" class="empty-box">
          <img class="u-empty-light" src="@/assets/images/market/empty_box.png" alt="" />
        <img class="u-empty-dark" src="@/assets/images/home/search-empty.png" alt="" />
          <span class="empty-text u-empty-text">目前没有任何数据</span>
        </div>
        <div v-else class="loading-more">加载中</div>
      </div>
    </div>

    <div class="bottom-space"></div>

    <TabBar active="首页" @switch="onTabSwitch" />

    <!-- Toast -->
    <transition name="fade">
      <div v-if="toast.show" class="toast">{{ toast.text }}</div>
    </transition>

    <!-- 公告通知弹窗（iBPro 铃铛点击实测：不跳页，弹窗展示公告） -->
    <transition name="fade">
      <div v-if="showNoticeModal" class="notice-modal-mask" @click.self="showNoticeModal = false">
        <div class="notice-modal">
          <div class="nm-header">
            <div class="nm-mascot" :style="{ backgroundImage: `url(${noticeMascot})` }"></div>
            <span class="nm-heading">公告通知</span>
            <div class="nm-read-all" @click="onNoticeReadAll">
              <span class="nm-read-all-icon" :style="{ backgroundImage: `url(${noticeReadAll})` }"></span>
              <span class="nm-read-all-text">全部已读</span>
            </div>
          </div>
          <div class="nm-list">
            <div
              v-for="item in noticeModalList.slice(0, 1)"
              :key="item.id"
              class="nm-item"
              @click="onNoticeDetail(item)"
            >{{ item.title }}</div>
          </div>
          <div class="nm-actions">
            <button class="nm-btn nm-btn-cancel" @click="showNoticeModal = false">我知道了</button>
            <button class="nm-btn nm-btn-primary" @click="onNoticeDetail(noticeModalList[0] || { id: 54 })">前往查看</button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { usePullRefresh } from '@/composables/usePullRefresh'
import { useThemeStore } from '@/store/theme'
import TabBar from '@/components/TabBar.vue'
import {
  getBanner, getAfficheList, getDiypage, getSaleCalendar, getThemeInfo,
} from '@/api'
import searchIcon from '@/assets/images/home/index_serch.png'
// 右上角客服/铃铛：换用 iBPro 原图（黑色透明底，48×48 源图），暗色下用 dark-invert 反色
import serviceIcon from '@/assets/images/header/ibpro_service.png'
import bellIcon from '@/assets/images/header/ibpro_notification.png'
import moreIcon from '@/assets/images/home/notice_more_sibo.png'
// 发现趋势横滑卡片：iBPro 原图（天下归一 / 铠甲战神）
import trendTianxia from '@/assets/images/trend/trend_tianxia.png'
import trendArmor from '@/assets/images/trend/trend_armor.gif'
// 公告通知弹窗：iBPro 原图
import noticeMascot from '@/assets/images/notice/notice-mascot.png'
import noticeReadAll from '@/assets/images/notice/notice-read-all.png'
// 有真实正文的公告（详情页数据源），用于铃铛弹窗"前往查看"落到真公告
import noticeDetailMap from '@/views/other/noticeDetailsData.js'

const router = useRouter()
const theme = useThemeStore()

const showDownloadBar = ref(false)
const banners = ref([])
const bannerIndex = ref(0)
const notices = ref([])
const noticeIndex = ref(0)
const menus = ref([])
const activities = ref([])
// 发现趋势卡片（iBPro 登录态实测 2 张）
const trendCards = [
  { name: '天下归一', img: trendTianxia },
  { name: '铠甲战神', img: trendArmor }
]
const goodsTabs = ['关注', '热门', '首发']
const goodsTab = ref('首发')
const goodsList = ref([])
const toast = reactive({ show: false, text: '' })
// 公告通知弹窗（iBPro 铃铛点击实测：不跳页，弹窗展示公告）
const showNoticeModal = ref(false)
// 只展示有真实正文的公告（详情页数据源），按发布时间倒序，"前往查看"能落到真公告
const noticeModalList = ref(
  Object.entries(noticeDetailMap)
    .map(([id, d]) => ({ id, title: d.title, createtime: d.createtime }))
    .sort((a, b) => b.createtime - a.createtime)
)

// 金刚区横向滑动指示条：轨道20px、滑块10px，滑块在 0~10px 间随滚动比例移动
const kkInner = ref(null)
const kkThumbOffset = ref(0)
function onKkScroll() {
  const el = kkInner.value
  if (!el) return
  const max = el.scrollWidth - el.clientWidth
  const ratio = max > 0 ? el.scrollLeft / max : 0
  kkThumbOffset.value = ratio * 10
}

const currentNotice = computed(() => notices.value[noticeIndex.value] || '')

let bannerTimer = null
let noticeTimer = null
let toastTimer = null

function showToast(text) {
  toast.text = text
  toast.show = true
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.show = false), 2000)
}

/** 状态值 → 文案（sale_status_text: 0=售卖中 2=即将开售，取自原站实测） */
function statusTextOf(g) {
  const map = { 0: '售卖中', 1: '已结束', 2: '即将开售', 3: '售卖中' }
  if (g.soldout === 1) return '已售罄'
  return map[g.sale_status_text] || '售卖中'
}

function activityStatusOf(act) {
  const now = Date.now()
  if (now < act.real_start_time) return '倒计时'
  if (now > act.real_end_time) return '已结束'
  return '倒计时'
}

async function loadAll() {
  const [bannerRes, noticeRes, diyRes, goodsRes, themeRes] = await Promise.all([
    getBanner(1), getAfficheList(), getDiypage(), getSaleCalendar(1), getThemeInfo('1'),
  ])

  if (bannerRes.code === 1) banners.value = bannerRes.data.data

  if (noticeRes.code === 1) {
    notices.value = noticeRes.data.data.map((n) => n.title)
    if (!noticeTimer) {
      noticeTimer = setInterval(() => {
        noticeIndex.value = (noticeIndex.value + 1) % Math.max(notices.value.length, 1)
      }, 3000)
    }
  }

  if (diyRes.code === 1) {
    const menu = diyRes.data.find((d) => d.type === 'menu')
    if (menu) menus.value = JSON.parse(menu.content).list
  }

  if (goodsRes.code === 1) {
    goodsList.value = goodsRes.data.map((g) => ({ ...g, statusText: statusTextOf(g) }))
  }

  if (themeRes.code === 1) {
    // 首页「精彩活动」只展示合成类活动；分解/置换在活动中心的三 tab 里展示
    activities.value = (themeRes.data.play || [])
      .filter((p) => (p.classify || 'regular') === 'regular')
      .map((p) => ({
        ...p,
        status: activityStatusOf(p),
      }))
  }
}

onMounted(async () => {
  await loadAll()
  bannerTimer = setInterval(() => {
    bannerIndex.value = (bannerIndex.value + 1) % Math.max(banners.value.length, 1)
  }, 4000)
})

onUnmounted(() => {
  clearInterval(bannerTimer)
  clearInterval(noticeTimer)
})

// 下拉刷新（原站 mescroll：首页可下拉重新加载）
usePullRefresh(loadAll)

// 顶部入口：原站实测跳转
function onSearch() { router.push({ path: '/pages/market/search' }) }
function onService() { router.push({ path: '/pages/my/service' }) }
function onNotice() { router.push({ path: '/pages/notice/noticeDetails', query: { id: 54 } }) }
function onNoticeMore() { router.push({ path: '/pages/notice/notice' }) }
// iBPro 铃铛实测：不跳转，弹出"公告通知"弹窗
function onBell() { showNoticeModal.value = true }
function onNoticeReadAll() { showToast('已全部标为已读') }
function onNoticeDetail(item) {
  showNoticeModal.value = false
  router.push({ path: '/pages/notice/noticeDetails', query: { id: item.id } })
}
function onMenu(m) {
  // 原站金刚区实测：直接用菜单自带的 path 跳转（mock 里已记录原站真实路径）
  // 路径与本地路由名有差异的，逐项映射到本地已实现的页面
  const map = {
    '活动入口': '/pages/compound/compound',    // 合成活动统一入口（原 compound/index 已合并）
    '抽奖转盘': '/pages/lottery/lottery1',     // 原站 lottery?id=1 → 本地转盘页
    '邀请好友': '/pages/invitation/invitation',
    '每日签到': '/pages/sign/index',
    '凤羽商城': '/pages/shop/shop',     // iBPro 金刚区第5项 → 本地积分商城页（后续按兑换商城1:1重做）
  }
  if (m.name === '抽签') {
    // 全民抽签发售（按 h5.kezhi.xyz 实测复刻，见 docs/08）
    router.push({ path: '/pages/activity/draw', query: { thm: 7 } })
    return
  }
  const path = map[m.name] || (m.path ? m.path.split('?')[0] : '')
  if (path) router.push({ path })
  else showToast(`「${m.name}」对应页面将在后续任务中实现`)
}
function onActivity(act) {
  // 原站首页「精彩活动」卡片 → 合成中心（数据源即合成主题 thm，已实现，真实跳转）
  router.push({ path: '/pages/compound/compound', query: { thm: '1' } })
}
function onGoods(g) {
  router.push({ path: '/pages/product/collection', query: { id: g.id, batch_id: g.batch_id } })
}
function onTabSwitch(item) {
  if (item.path === '/pages/index/index') return
  // 已实现页面真实跳转；其余 tab 待实现
  if (item.path === '/pages/compound/index') {
    router.push({ path: '/pages/compound/compound' })
    return
  }
  if (item.path === '/pages/market/market') {
    router.push({ path: '/pages/market/market' })
    return
  }
  if (item.path === '/pages/assets/assets') {
    router.push({ path: '/pages/assets/assets' })
    return
  }
  if (item.path === '/pages/my/my') {
    router.push({ path: '/pages/my/my' })
    return
  }
  router.push({ path: item.path })  // 兜底：tab 全部真实跳转
}
</script>

<style scoped>
/* ==== 以下样式值均取自原站实测（DOM + 截图取色） ==== */

.home-page {
  min-height: 100vh;
  background: var(--t-bg-fff);
  position: relative;
}

/* 顶部搜索栏：原站实测总高 44px（fixed/absolute 覆盖，不推挤内容），
   下载条出现时为半透明黑罩叠在其上，轮播恒从 y=44 开始 */
.search-bar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 44px;
  display: flex;
  align-items: center;
  padding: 0 14px 0 19px;
  gap: 12px;
  background: var(--t-bg-fff);
  z-index: 10;
}

.search-pill {
  flex: 1;
  height: 31px;
  background: var(--t-bg-f5f5f5);
  border-radius: 6px; /* 对齐 iBPro 搜索框圆角 6px */
  display: flex;
  align-items: center;
  padding: 0 10px;
  gap: 8px;
  cursor: pointer;
}

.search-icon {
  width: 13px;
  height: 13px;
  object-fit: contain;
}

.search-placeholder {
  font-size: 11px;
  color: #becacc;
}

/* 顶部右侧图标：18×18（按用户要求比 iBPro 的 16px 大 2px），图标间距16px、右边距14px */
.bar-icon {
  width: 18px;
  height: 18px;
  object-fit: contain;
  cursor: pointer;
}

.bell-wrap {
  position: relative;
  display: flex;
  margin-left: 4px; /* 搜索栏 gap 12 + 4 = iBPro 实测图标间距 16px */
}

/* 下载APP条：原站实测 fixed 43px、半透明黑罩 rgba(0,0,0,0.3)、z-index 999，
   叠在搜索栏上方，不影响下方内容位置 */
.download-bar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 20;
  height: 43px;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  padding: 0 10px 0 16px;
  gap: 10px;
}

.dl-text {
  flex: 1;
  font-size: 15px;
  font-weight: 400;
  color: var(--t-fg-1a1a1a);
  white-space: nowrap;
}

.dl-btn {
  background: linear-gradient(90deg, #fdeec9, #f8d893);
  border-radius: 14px;
  font-size: 13px;
  font-weight: 600;
  color: #4a3a17;
  padding: 5px 14px;
  cursor: pointer;
}

.dl-close {
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

/* 原站实测：内容恒从 y=44 开始（搜索栏/下载条均为覆盖层，不推挤内容） */
.page-body {
  padding-top: 44px;
}

/* 轮播图：原站实测为固定高度裁剪显示（aspectFill），高 126px */
.banner-wrap {
  position: relative;
  margin: 0 10px;
  border-radius: 12px;
  overflow: hidden;
  height: 166px;
  background: #c0392b;
}

.banner-item {
  display: none;
  height: 100%;
}

.banner-item.current {
  display: block;
  height: 100%;
}

.banner-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.banner-indicator {
  position: absolute;
  bottom: 10px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  gap: 4px;
}

.indicator-dot {
  width: 12px;
  height: 3px;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.45);
}

.indicator-dot.on {
  background: var(--t-bg-fff);
}

/* 公告栏：塞波岛实测 .notice(h48 / bg #F6F6F6 / radius 8 / padding 10px / margin-top 15px) */
.notice-bar {
  margin: 15px 10px 10px;
  height: 48px;
  background: var(--t-bg-f6f6f6);
  border-radius: 8px;
  display: flex;
  align-items: center;
  padding: 0 10px;
  gap: 2px;
  cursor: pointer;
  overflow: hidden;
}

/* "公告"标签：塞波岛 16px bold #333 */
.notice-label {
  font-size: 16px;
  font-weight: 700;
  color: var(--t-fg-333);
  flex-shrink: 0;
}

/* 垂直轮播区：塞波岛 .swiper_n h25 */
.notice-scroll {
  flex: 1;
  height: 25px;
  overflow: hidden;
  position: relative;
}

/* 正文：塞波岛 .swiper-item_n 12px #666 */
.notice-text {
  display: block;
  font-size: 12px;
  color: var(--t-fg-666);
  line-height: 25px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.notice-slide-enter-active,
.notice-slide-leave-active {
  transition: all 0.4s;
}

.notice-slide-enter-from {
  transform: translateY(25px);
  opacity: 0;
}

.notice-slide-leave-to {
  transform: translateY(-25px);
  opacity: 0;
}

/* 右侧"≡"三条杠：塞波岛实测 10×10 */
.notice-more {
  width: 10px;
  height: 10px;
  object-fit: contain;
  flex-shrink: 0;
}

/* 金刚区：对标 iBPro——横向可左滑。实测参数：item 固定宽42px + gap31px + 左右padding21px
   6项总宽 21+42*6+31*5+21 ≈ 448px > 375 屏宽，超出部分可左滑（不再是平分挤一排） */
.kingkong {
  height: 79px;
  margin-top: 17px; /* iBPro 实测：公告条底→金刚区顶 17px */
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.kingkong-inner {
  display: flex;
  flex-wrap: nowrap;
  justify-content: flex-start;
  gap: 31px;
  padding: 0 21px;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}
.kingkong-inner::-webkit-scrollbar {
  display: none;
}

.kk-item {
  flex: 0 0 42px;
  width: 42px;
  height: 59px;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
}

.kk-icon {
  width: 38px;
  height: 38px;
  object-fit: contain;
}

/* 邀请好友图标原图为白底方形，其他四个为圆形透明底；
   按用户要求裁成圆形，与其余四个视觉一致 */
.kk-icon-round {
  border-radius: 50%;
}

.kk-name {
  margin-top: 4px;
  font-size: 10px;
  line-height: 14px;
  white-space: nowrap;
  color: var(--t-kk-name);
}

/* 金刚区横向滑动指示条：对标 iBPro——轨道 20×3 灰#ccc 居中，滑块 10×3 白#fff */
.menu-scroll-track {
  width: 20px;
  height: 3px;
  margin: 10px auto 0;
  border-radius: 3px;
  background: #cccccc;
  overflow: hidden;
}
.menu-scroll-thumb {
  display: block;
  width: 10px;
  height: 3px;
  border-radius: 3px;
  background: #ffffff;
  will-change: transform;
}

/* 精彩活动 */
.activity-section {
  margin-top: 5px;
}

/* 与发现趋势标题同一套字体（iBPro 实测：PingFang SC 优先 / 16px / 600 / 22px / #000） */
.section-title {
  font-family: 'PingFang SC', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', 'Hiragino Sans GB', 'Microsoft YaHei', Arial, sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  color: #000;
  padding: 0 12px 4px;
}

.activity-scroll {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding: 8px 12px 18px;
  scrollbar-width: none;
}

.activity-scroll::-webkit-scrollbar {
  display: none;
}

.activity-card {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  cursor: pointer;
  /* 对齐塞波岛：白底卡片 + 浅灰描边（圆角按用户要求 12px） */
  background: var(--t-bg-fff);
  border: 1px solid #f0f0f0;
  border-radius: 12px;
  padding: 10px 12px;
}

[data-theme="dark"] .activity-card {
  background: var(--t-bg-fff);
  border-color: #333;
}

.act-img {
  width: 76px;
  height: 76px;
  border-radius: 10px;
  object-fit: cover;
}

.act-info {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.act-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--t-fg-1a1a1a);
  max-width: 120px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.act-tags {
  display: flex;
  gap: 6px;
}

.tag {
  font-size: 11px;
  padding: 3px 8px;
  border-radius: 4px;
  line-height: 1.2;
}

.tag-gray {
  background: var(--t-bg-f2f3f5);
  color: var(--t-fg-666);
}

.tag-yellow {
  background: #fff3cf;
  color: #c8891a;
}

/* 发现趋势（iBPro 登录态实测）：标题16px/600/#000，横滑卡片 188×134 圆角10 间距16 */
.trend-section {
  margin-top: 0;
  background: #fff;
}
.trend-title {
  margin: 0;
  padding: 6px 14px 0;
  font-family: 'PingFang SC', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', 'Hiragino Sans GB', 'Microsoft YaHei', Arial, sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  color: #000;
}
.trend-scroll {
  width: 375px;
  overflow-x: auto;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;
}
.trend-scroll::-webkit-scrollbar {
  display: none;
}
.trend-list {
  display: flex;
  gap: 16px;
  width: max-content;
  padding: 14px 14px 12px;
}
.trend-card {
  width: 188px;
  height: 134px;
  flex: 0 0 188px;
  object-fit: cover;
  border-radius: 10px;
  display: block;
}

/* 商品列表 Tabs */
.goods-tabs {
  display: flex;
  gap: 26px;
  padding: 10px 12px 0;
}

.goods-tab {
  font-size: 16px;
  color: var(--t-fg-9a9a9a);
  position: relative;
  padding-bottom: 8px;
  cursor: pointer;
}

.goods-tab.on {
  font-size: 18px;
  font-weight: 700;
  color: var(--t-fg-1a1a1a);
}

.goods-tab.on::after {
  content: '';
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: 0;
  width: 24px;
  height: 4px;
  border-radius: 2px;
  background: #ffc833;
}

/* 商品表格 */
.goods-table {
  padding: 0 12px;
}

.goods-head {
  display: flex;
  align-items: center;
  padding: 14px 0 12px;
  font-size: 13px;
  color: var(--t-fg-9a9a9a);
}

.goods-head .col-name {
  flex: 1;
}

.goods-head .col-status {
  width: 90px;
  text-align: center;
}

.goods-head .col-price {
  width: 80px;
  text-align: right;
}

.goods-row {
  display: flex;
  align-items: center;
  padding: 10px 0;
  cursor: pointer;
}

.goods-name-cell {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
}

.goods-cover {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  object-fit: cover;
}

.goods-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--t-fg-1a1a1a);
  max-width: 180px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.goods-issuer {
  margin-top: 4px;
  font-size: 11px;
  color: var(--t-fg-9a9a9a);
}

.goods-status {
  width: 90px;
  text-align: center;
  font-size: 13px;
  color: var(--t-fg-666);
}

.goods-price {
  width: 80px;
  text-align: right;
  font-size: 15px;
  font-weight: 700;
  color: var(--t-fg-1a1a1a);
}

/* 空态 / 加载 */
.empty-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px 0 40px;
  gap: 10px;
}

.empty-img {
  width: 120px;
  object-fit: contain;
}

.empty-text {
  font-size: 13px;
  color: #b9bdc4;
}

.loading-more {
  text-align: center;
  padding: 16px 0 20px;
  font-size: 13px;
  color: #b9bdc4;
}

.bottom-space {
  height: 60px;
}

/* Toast */
.toast {
  position: fixed;
  left: 50%;
  bottom: 120px;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.75);
  color: var(--t-fg-fff);
  font-size: 14px;
  padding: 10px 18px;
  border-radius: 8px;
  max-width: 80%;
  text-align: center;
  z-index: 999;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* ===== 公告通知弹窗（iBPro 铃铛点击实测 1:1） ===== */
.notice-modal-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1100;
}
.notice-modal {
  width: 301px;
  box-sizing: border-box;
  padding: 5px 18px 18px;
  border-radius: 14px;
  background: linear-gradient(215.56deg, #fff4d6 0%, #ffffff 24.614%, #ffffff 100%);
  box-shadow: 0 10px 21px 2px rgba(0, 0, 0, 0.05);
}
.nm-header {
  display: flex;
  align-items: flex-start;
  height: 67px;
}
.nm-mascot {
  width: 42px;
  height: 42px;
  flex: 0 0 42px;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
.nm-heading {
  margin: 14px 0 0;
  font-family: 'PingFang SC', -apple-system, BlinkMacSystemFont, 'Microsoft YaHei', sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  color: #14151a;
}
.nm-read-all {
  display: flex;
  align-items: center;
  margin-left: auto;
  margin-top: 17px;
  gap: 4px;
}
.nm-read-all-icon {
  width: 13px;
  height: 13px;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
.nm-read-all-text {
  font-family: 'PingFang SC', -apple-system, BlinkMacSystemFont, 'Microsoft YaHei', sans-serif;
  font-size: 12px;
  font-weight: 400;
  line-height: 17px;
  color: rgba(20, 21, 26, 0.5);
}
.nm-list {
  padding-top: 0;
}
.nm-item {
  font-family: 'PingFang SC', -apple-system, BlinkMacSystemFont, 'Microsoft YaHei', sans-serif;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: #14151a;
  cursor: pointer;
}
.nm-actions {
  display: flex;
  gap: 9px;
  margin-top: 31px;
}
.nm-btn {
  width: 128px;
  height: 40px;
  border-radius: 8px;
  font-family: 'PingFang SC', -apple-system, BlinkMacSystemFont, 'Microsoft YaHei', sans-serif;
  font-size: 14px;
  font-weight: 600;
  line-height: 40px;
  text-align: center;
  cursor: pointer;
  padding: 0;
}
.nm-btn-cancel {
  background: #ffffff;
  color: #000000;
  border: 1px solid #e7e7e7;
  box-sizing: border-box;
}
.nm-btn-primary {
  background: #ffc833;
  color: #000000;
  border: 0;
}
</style>
