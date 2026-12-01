<template>
  <div class="da-page">
    <!-- 顶部导航：返回 + 居中标题 -->
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">抽签</div>
    </div>

    <div class="da-body">
      <!-- 顶部藏品展示：相框 + 底座 + 名称 + 限量（尺寸与数值对齐发售详情页） -->
      <div class="da-showroom">
        <div class="da-frame">
          <div class="da-frame-inner"></div>
          <img class="da-frame-img" :src="posterImg" alt="活动藏品" />
        </div>
        <div class="da-pedestal"></div>
        <div class="da-goods-name">辰龙</div>
        <div class="da-limit-line">
          <span class="da-limit-tag">限量</span>
          <span class="da-limit-num">{{ totalNum }}份</span>
        </div>
      </div>

      <!-- 副标题 -->
      <div class="da-subtitle">{{ info.title || '全民抽签发售重磅来袭！' }}</div>

      <!-- 发售流程 4 段时间轴 -->
      <div class="da-section-title"><span class="da-bar"></span>发售流程</div>
      <div class="da-steps">
        <template v-for="(s, i) in setupSteps" :key="i">
          <div class="da-step" :class="{ on: isCurrentTime(i) }">
            <div class="da-step-name">{{ s.name }}</div>
            <div class="da-step-date">{{ s.date }}</div>
            <div class="da-step-time">{{ s.time }}</div>
          </div>
          <img v-if="i < 3" class="da-step-arrow" :src="rightImg" alt="" />
        </template>
      </div>
      <div class="da-tip">提示:中签后请及时前往首页发售付款，超时将关闭权益</div>

      <!-- 参与抽签数（7 位格子） -->
      <div class="da-section-title da-row">
        <span class="da-row-left"><span class="da-bar"></span>参与抽签数</span>
        <span class="da-row-right">达到公布中签时间时自动开奖</span>
      </div>
      <div class="da-digits">
        <span v-for="(d, i) in digits" :key="i" class="da-digit">{{ d }}</span>
      </div>

      <!-- 我的抽签码 -->
      <div class="da-section-title"><span class="da-bar"></span>我的抽签码</div>
      <div v-if="!codeList.length" class="da-no-code">暂无抽签码</div>
      <div v-else class="da-code-list">
        <div v-for="(c, i) in codeList" :key="i" class="da-code-row">
          <span class="da-code-num">{{ c.code }}</span>
          <span class="da-code-line"></span>
          <span class="da-code-status" :class="{ win: c.status === 1 }">{{ codeStatus(c) }}</span>
        </div>
      </div>

      <!-- 底部风险提示 -->
      <div class="da-risk">
        <p>*风险提示:本平台发行的数字藏品仅具备收藏欣赏价值，官 方对藏品价格不构成任何指导意义请谨慎购买，严防炒作。</p>
        <p>*运营中心有权根据运营策略做出调整，最终解释权归本平台所有。</p>
      </div>
      <div class="da-rule-entry" @click="toRule">查看活动规则 &gt;</div>
    </div>

    <!-- 底部固定操作栏 -->
    <div class="da-bottom">
      <template v-if="hasCodes && !hasWin">
        <div class="da-add-wrap" @click="toInvite">
          <div class="da-add">加签</div>
          <div class="da-add-sub">邀请好友</div>
        </div>
      </template>
      <div v-if="hasWin" class="da-draw-btn da-buy-btn" @click="goBuy">去购买</div>
      <div v-else class="da-draw-btn" :class="{ disabled: !canDraw }" @click="onDraw">
        {{ canDraw ? '抽签' : (todayStatus === 2 ? '抽签已结束' : '次数不足') }}
      </div>
    </div>

    <!-- 恭喜你 抽签码弹窗 -->
    <div v-if="showNum" class="da-mask" @click.self="showNum = false">
      <div class="da-dialog">
        <div class="da-dialog-title">恭喜你</div>
        <div class="da-dialog-code">抽签码：{{ num.join(',') }}</div>
        <div class="da-dialog-btn" @click="showNum = false">我知道了</div>
      </div>
    </div>

    <div v-if="toast" class="da-toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { usePullRefresh } from '@/composables/usePullRefresh'
import { getDrawInfo, getDrawRecord, submitDraw } from '@/api'
import { grantEntitlement, clearEntitlement } from '@/utils/drawEntitlement'
import posterImg from '@/assets/images/drawActivity/fm_image.jpg'
import rightImg from '@/assets/images/drawActivity/right.png'

const router = useRouter()
const route = useRoute()
const ACT_ID = 7
// 中签演示开关：URL 带 win=1 时进入「已中签 + 开放购买」状态，用于演示中签后购买链路（默认行为不变）
const winDemo = computed(() => route.query.win === '1')
const info = ref({ codeList: [] })
const codeList = ref([])
const digits = ref([])
const num = ref([])
const showNum = ref(false)
const toast = ref('')
const nowTs = ref(Math.floor(Date.now() / 1000))
let toastTimer = null
let clockTimer = null

function showToast(msg) {
  toast.value = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 1800)
}

// 阶段：0 未开始 / 1 进行中 / 2 已结束（对齐原站 checkTimeBetween）
const todayStatus = computed(() => {
  const n = nowTs.value
  const s = Number(info.value.reg_start_time || 0)
  const e = Number(info.value.reg_end_time || 0)
  if (s && n < s) return 0
  if (e && n > e) return 2
  return 1
})
const canDraw = computed(() => todayStatus.value === 1 && Number(info.value.remaining) > 0)
const hasCodes = computed(() => codeList.value.length > 0)
// 藏品发行份数：接口若返回则优先，否则兜底发售页展示值
const totalNum = computed(() => Number(info.value.total_num || info.value.sale_total_num) || 50000)
// 是否已中签：演示开关打开、或接口返回 status=1
const hasWin = computed(() => winDemo.value || codeList.value.some((c) => Number(c.status) === 1))
// 中签购买跳转：原站规则「中签后前往首页发售付款」，跳到 Q版神龙首发商品详情
function goBuy() {
  router.push({ path: '/pages/product/collection', query: { id: 54, batch_id: '4' } })
}

function codeStatus(c) {
  if (Number(c.status) === 1) return '已中签'
  const win = Number(info.value.winning_time || 0)
  return win && nowTs.value >= win ? '未中签' : '待开签'
}

function fmtTime(ts) {
  if (!ts) return { date: '--', time: '--' }
  const d = new Date(Number(ts) * 1000)
  if (isNaN(d.getTime())) return { date: '--', time: '--' }
  const p = (n) => String(n).padStart(2, '0')
  return { date: `${p(d.getMonth() + 1)}-${p(d.getDate())}`, time: `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}` }
}
const setupSteps = computed(() => {
  const f = (ts) => fmtTime(ts)
  return [
    { ...f(info.value.reg_start_time), name: '抽签开始' },
    { ...f(info.value.reg_end_time), name: '抽签结束' },
    { ...f(info.value.winning_time), name: '公布中签' },
    { ...f(info.value.purchase_time), name: '开放购买' },
  ]
})
function isCurrentTime(step) {
  const n = nowTs.value
  const s = Number(info.value.reg_start_time || 0)
  const e = Number(info.value.reg_end_time || 0)
  const w = Number(info.value.winning_time || 0)
  const p = Number(info.value.purchase_time || 0)
  if (!n) return step === 0
  if (n < s || n < e) return step === 0
  if (n < w) return step === 1
  if (!p || n < p) return step === 2
  return step === 3
}

async function loadInfo() {
  const res = await getDrawInfo(ACT_ID)
  if (res.code === 1 && res.data) {
    info.value = res.data
    codeList.value = Array.isArray(res.data.codeList) ? res.data.codeList : []
    // 演示模式：注入一条已中签码，让中签状态与购买入口可见（不改动默认抽签行为）
    if (winDemo.value && !codeList.value.some((c) => Number(c.status) === 1)) {
      codeList.value = [{ code: '174748', status: 1 }, ...codeList.value]
    }
    // 授予/清除首发购权益：演示开关或接口真实中签时授予，否则清除（避免上次演示残留）
    const realWin = codeList.value.some((c) => Number(c.status) === 1)
    if (realWin) {
      grantEntitlement({ expired: route.query.expired === '1' })
    } else {
      clearEntitlement()
    }
    nowTs.value = Number(res.time) || Math.floor(Date.now() / 1000)
    const total = String(Math.max(0, Number(res.data.all_count) || 0)).padStart(7, '0')
    digits.value = total.split('')
  } else {
    showToast(res.msg || '活动不存在')
  }
  getDrawRecord(ACT_ID).then((r) => { if (r.code === 1) { /* 中签名单：本页不展示滚动，记录页用 */ } })
}

async function onDraw() {
  if (!canDraw.value) {
    showToast(todayStatus.value === 2 ? '抽签已结束' : (todayStatus.value === 0 ? '暂未开始' : '次数不足'))
    return
  }
  const res = await submitDraw(ACT_ID)
  if (res.code === 1) {
    num.value = String(res.data || '').split('')
    showNum.value = true
    await loadInfo()
  } else {
    showToast(res.msg || '抽签失败')
  }
}

function goBack() { router.back() }
function toRule() {
  sessionStorage.setItem('draw-text', info.value.content || '')
  router.push({ path: '/pages/rules/rules', query: { type: 4 } })
}
function toInvite() { router.push({ path: '/pages/invitation/invitation' }) }

usePullRefresh(loadInfo)

onMounted(() => {
  loadInfo()
  clockTimer = setInterval(() => (nowTs.value = Math.floor(Date.now() / 1000)), 1000)
})
</script>

<style scoped>
.da-page {
  min-height: 100vh;
  background: var(--c-bg);
  color: var(--c-text);
  padding-bottom: 92px;
  box-sizing: border-box;
}
.nav-bar {
  position: relative;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-bg);
}
.nav-back {
  position: absolute;
  left: 12px;
  top: 0;
  height: 44px;
  display: flex;
  align-items: center;
}
.nav-back img { width: 20px; height: 20px; }
.nav-title { font-size: 16px; font-weight: 600; }
.da-body { padding: 0 14px; }

/* 藏品展示：整块完全照搬发售详情页展厅（GoodsDetail.vue .show-room） */
.da-showroom {
  display: flex;
  flex-direction: column;
  align-items: center;
  /* 通栏，抵消 .da-body 左右 14px padding，使展厅为全宽 100% */
  margin: 0 -14px;
  /* 发售页展厅顶部留 94px；抽签页已有 44px 导航，此处补 50px 合计 94px，避免相框顶部溢出到导航栏 */
  padding-top: 50px;
  padding-bottom: 26px; /* 对齐发售页份数标签下方留白 */
  background: url('@/assets/images/product/market_bg.png') no-repeat top center,
    #000;
  background-size: 100% 721px;
  perspective: 1000px;
}
/* 外框（原站 border1）：279×506，padding 13px，整体 rotateY 摆动 */
.da-frame {
  position: relative;
  width: 279px;
  height: 506px;
  padding: 13px;
  box-sizing: border-box;
  background: url('@/assets/images/product/border1.png') no-repeat center / 100% 100%;
  box-shadow: rgba(0, 0, 0, .2) 0 10px 20px, rgba(255, 255, 255, .1) 0 0 30px;
  transform-style: preserve-3d;
  animation: da-swing 6s ease-in-out infinite;
}
@keyframes da-swing {
  0%, 100% { transform: rotateY(-10deg); }
  50% { transform: rotateY(10deg); }
}
/* 内框（原站 border2）：253×480，padding 7px */
.da-frame-inner {
  position: absolute;
  left: 13px; top: 13px;
  width: 253px; height: 480px;
  padding: 7px;
  box-sizing: border-box;
  background: url('@/assets/images/product/border2.png') no-repeat center / 100% 100%;
}
/* 藏品图：239×466 */
.da-frame-img {
  position: absolute;
  left: 20px; top: 20px;
  width: 239px; height: 466px;
  object-fit: cover;
}
/* 底座展台（原站 taizi）：全宽 × 90px，位于相框下方 50px */
.da-pedestal {
  width: 100%;
  height: 90px;
  margin-top: 50px;
  background: url('@/assets/images/product/taizi.png') no-repeat center / 100% 100%;
}
/* 藏品名称：20px 加粗白字，对齐发售页 gd-name（黑展厅白字，不随主题） */
.da-goods-name {
  margin-top: 6px;
  font-size: 20px;
  font-weight: 600;
  color: #fff;
}
/* 限量份数（对齐发售详情页） */
.da-limit-line {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 12px;
}
.da-limit-tag {
  background: #ffc833;
  color: #1a1a1a;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 3px;
  font-weight: 600;
}
.da-limit-num {
  background: #2c2c2e;
  color: #fff;
  font-size: 12px;
  padding: 2px 10px;
  border-radius: 3px;
}
.da-subtitle {
  text-align: center;
  font-size: 19px;
  font-weight: 800;
  margin: 16px 0 22px;
}
.da-section-title {
  display: flex;
  align-items: center;
  font-size: 15px;
  font-weight: 700;
  margin: 16px 0 12px;
}
.da-bar { display: inline-block; width: 3px; height: 15px; background: #1e1e1e; margin-right: 7px; border-radius: 2px; }
[data-theme="dark"] .da-bar { background: #e8e8e8; }
.da-row { justify-content: space-between; }
.da-row-left { display: flex; align-items: center; }
.da-row-right { font-size: 11px; color: var(--c-text-3); font-weight: 400; }

.da-steps { display: flex; align-items: center; justify-content: space-between; }
.da-step {
  flex: 1;
  min-width: 0;
  text-align: center;
  padding: 10px 2px;
  border-radius: 8px;
  background: var(--c-bg-sub);
  color: var(--c-text-2);
}
.da-step.on { background: #1e1e1e; color: #fff; }
.da-step-name { font-size: 12px; font-weight: 600; }
.da-step-date { font-size: 12px; margin-top: 5px; }
.da-step-time { font-size: 10px; margin-top: 2px; opacity: .85; }
.da-step-arrow { width: 9px; height: 14px; margin: 0 4px; flex: none; }
.da-tip { text-align: center; font-size: 11px; color: var(--c-text-3); margin: 14px 0 4px; }

.da-digits { display: flex; gap: 6px; }
.da-digit {
  flex: 1;
  min-width: 0;
  height: 40px;
  line-height: 38px;
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  border: 1px solid var(--c-text-2);
  border-radius: 8px;
}

.da-no-code { text-align: center; color: var(--c-text-3); font-size: 14px; padding: 26px 0; }
.da-code-list { padding: 2px 0 8px; }
.da-code-row { display: flex; align-items: center; padding: 10px 0; }
.da-code-num { font-size: 15px; font-weight: 700; letter-spacing: 1px; flex: none; }
.da-code-line { flex: 1; border-bottom: 1px dashed var(--c-text-3); margin: 0 12px; }
.da-code-status { font-size: 13px; flex: none; }
.da-code-status.win { color: #e6a100; }

.da-risk { margin-top: 28px; }
.da-risk p { font-size: 10px; line-height: 1.6; color: var(--c-text-3); margin: 0 0 4px; }
.da-rule-entry { text-align: center; font-size: 12px; color: var(--c-text-2); margin-top: 14px; text-decoration: underline; }

.da-bottom {
  position: fixed;
  left: 0; right: 0; bottom: 0;
  z-index: 20;
  display: flex;
  gap: 10px;
  padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
  background: var(--c-bg);
  box-shadow: 0 -2px 12px rgba(0,0,0,.04);
}
.da-draw-btn {
  flex: 1;
  height: 48px;
  line-height: 48px;
  text-align: center;
  border-radius: 26px;
  background: #1e1e1e;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
}
.da-draw-btn.disabled { background: #bbb; color: #f2f2f2; }
/* 中签后「去购买」：对齐发售页购买按钮金黄色 */
.da-buy-btn { background: #fcc82b; color: #000; }
[data-theme="dark"] .da-buy-btn { background: #fcc82b; color: #000; }
[data-theme="dark"] .da-draw-btn { background: #e8e8e8; color: #1e1e1e; }
[data-theme="dark"] .da-draw-btn.disabled { background: #555; color: #999; }
.da-add-wrap {
  width: 116px;
  height: 48px;
  border-radius: 26px;
  background: #1e1e1e;
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.da-add { font-size: 15px; font-weight: 600; line-height: 1.1; }
.da-add-sub { font-size: 9px; opacity: .8; line-height: 1.2; }
[data-theme="dark"] .da-add-wrap { background: #e8e8e8; color: #1e1e1e; }

.da-mask {
  position: fixed; inset: 0; z-index: 100;
  background: rgba(0,0,0,.55);
  display: flex; align-items: center; justify-content: center;
}
.da-dialog {
  width: 78%;
  background: #fff;
  border-radius: 12px;
  padding: 26px 18px 18px;
  text-align: center;
  color: #1e1e1e;
}
.da-dialog-title { font-size: 18px; font-weight: 700; }
.da-dialog-code { font-size: 14px; margin: 22px 0 26px; color: #333; }
.da-dialog-btn {
  height: 42px; line-height: 42px; border-radius: 22px;
  background: #1e1e1e; color: #fff; font-size: 15px; font-weight: 600;
}
.da-toast {
  position: fixed; left: 50%; top: 45%; transform: translate(-50%, -50%);
  z-index: 200; background: rgba(0,0,0,.8); color: #fff;
  padding: 10px 18px; border-radius: 6px; font-size: 13px;
}
</style>
