<template>
  <div class="ol-page">
    <!-- 顶部主导航 -->
    <div class="ol-nav">
      <div class="nav-arrow" @click="router.back()">
        <svg class="dark-invert" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1a1a1a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
      </div>
      <div class="nav-tabs">
        <span
          v-for="t in mainTabs"
          :key="t"
          class="nav-tab"
          :class="{ on: mainTab === t }"
          @click="mainTab = t"
        >{{ t }}</span>
      </div>
    </div>

    <!-- 子筛选 Tab -->
    <div class="sub-tabs" v-if="mainTab === '常规'">
      <span
        v-for="t in subTabs"
        :key="t"
        class="sub-tab"
        :class="{ on: subTab === t }"
        @click="subTab = t"
      >{{ t }}</span>
    </div>

    <!-- 订单列表 -->
    <div class="order-list">
      <div
        v-for="o in filteredOrders"
        :key="o.id"
        class="order-card"
        @click="goDetail(o)"
      >
        <div class="oc-head">
          <span class="oc-sn">订单编号：{{ maskSn(o.order_sn) }}</span>
          <svg class="copy-icon" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#999" stroke-width="2"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>
          <span class="oc-status" :class="{ amber: [1, 7].includes(o.order_status) }">{{ statusText(o) }}</span>
          <span v-if="o.order_status === 1" class="oc-countdown">{{ countdownText(o) }}</span>
        </div>
        <div class="oc-body">
          <img class="oc-img" :src="o.goods_cover_image" :alt="o.goods_name" />
          <div class="oc-goods">
            <div class="oc-name">{{ o.goods_name }}</div>
            <div class="oc-time-sub">{{ fmtTime(o.createtime) }}</div>
          </div>
        </div>
        <div class="oc-foot">
          <span class="oc-pay-label">应付款</span>
          <span class="oc-price"><span class="oc-price-sym">¥</span> {{ o.total_price }}</span>
        </div>
      </div>

      <div v-if="!filteredOrders.length" class="empty-box">
        <img class="empty-img empty-img-light u-empty-light" :src="emptyImgLight" alt="空" />
        <img class="empty-img empty-img-dark u-empty-dark" :src="emptyImgDark" alt="空" />
        <div class="empty-text u-empty-text">目前没有任何数据</div>
      </div>
    </div>

    <TabBar @switch="onTabSwitch" />
    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import TabBar from '@/components/TabBar.vue'
import { getOrderList } from '@/api'
import emptyImgLight from '@/assets/images/market/empty_box.png'
import emptyImgDark from '@/assets/images/home/search-empty.png'

const route = useRoute()
const router = useRouter()
const mainTabs = ['常规', '合成', '委托', '求购', '寄售']
const subTabs = ['全部', '已完成', '批量付', '待支付', '进行中', '已取消']
// 原站实测：我的页入口 current 参数控制主 tab（0常规/1合成/2委托/3求购/4寄售），默认常规
const mainTab = ref(mainTabs[Number(route.query.current) || 0] || '常规')
const subTab = ref('全部')
// 从我的页不同入口连续跳入（仅 query 变化）时组件复用，需监听 query 同步主 tab
watch(() => route.query.current, (c) => {
  mainTab.value = mainTabs[Number(c) || 0] || '常规'
  subTab.value = '全部'
})
const orders = ref([])
const toast = ref('')
let toastTimer = null
let tickTimer = null
const nowTs = ref(Math.floor(Date.now() / 1000))

const filteredOrders = computed(() => {
  // 原站实测 orderMap：已完成=2 / 待支付=1 / 进行中=7(藏品转入中) / 已取消=3，批量付=type 2
  if (subTab.value === '批量付') return orders.value.filter((o) => o.order_type === 2)
  const statusMap = { 已完成: 2, 待支付: 1, 已取消: 3, 进行中: 7 }
  const s = statusMap[subTab.value]
  if (s === undefined) return orders.value
  return orders.value.filter((o) => o.order_status === s)
})

function showToast(text) {
  toast.value = text
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2000)
}

onMounted(async () => {
  const res = await getOrderList()
  if (res.code === 1) orders.value = res.data.data || []
  tickTimer = setInterval(() => (nowTs.value = Math.floor(Date.now() / 1000)), 1000)
})

onUnmounted(() => clearInterval(tickTimer))

function maskSn(sn) {
  // 原站实测脱敏格式：20261****12365（前5 + **** + 后5）
  return sn ? `${sn.slice(0, 5)}****${sn.slice(-5)}` : ''
}

// 状态文案取原站 type1 状态枚举的 title 字段（卡片渲染 orderStatusInfo.title）
function statusText(o) {
  const map = { 1: '待付款', 2: '成功', 3: '订单已取消', 5: '待退款', 6: '已退款', 7: '藏品转入中' }
  return map[o.order_status] || ''
}

function countdownText(o) {
  const remain = o.createtime + (o.pay_expire || 300) - nowTs.value
  if (remain <= 0) return '00:00'
  const m = Math.floor(remain / 60)
  const s = remain % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function fmtTime(ts) {
  if (!ts) return ''
  const d = new Date(ts * 1000)
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

function goDetail(o) {
  router.push({ path: '/pages/order/defaultDetail', query: { id: o.id, orderType: 1 } })
}

// 底部导航跳转（与其他主页面行为一致：已实现的 5 个 tab 真实跳转）
function onTabSwitch(item) {
  if (['/pages/index/index', '/pages/compound/compound', '/pages/market/market', '/pages/assets/assets', '/pages/my/my'].includes(item.path)) {
    router.push({ path: item.path })
    return
  }
  router.push({ path: item.path })  // 兜底：tab 全部真实跳转
}
</script>

<style scoped>
/* 页面白底 + 灰卡（原站订单列表实测，用户截图取样 #F6F6F6） */
.ol-page {
  min-height: 100vh;
  background: var(--t-bg-fff);
  padding-bottom: 70px;
}

.ol-nav {
  background: var(--t-bg-fff);
  position: relative;
  display: flex;
  align-items: center;
  padding: 0 12px;
  height: 44px;
}

.nav-arrow {
  display: flex;
  margin-right: 8px;
}

.nav-tabs {
  display: flex;
  gap: 20px;
  align-items: center;
}

.nav-tab {
  font-size: 15px;
  color: var(--t-fg-666);
  position: relative;
  padding: 10px 0;
}

/* 选中主 tab：底部线性（文字加粗 + 底部黄条），子筛选 tab 才用黄底 */
.nav-tab.on {
  color: var(--t-fg-1a1a1a);
  font-weight: 600;
}

.nav-tab.on::after {
  content: '';
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: 4px;
  width: 20px;
  height: 3px;
  border-radius: 2px;
  background: #fcc82b;
}

.sub-tabs {
  background: var(--t-bg-fff);
  display: flex;
  gap: 16px;
  padding: 6px 12px 10px;
  overflow-x: auto;
}

.sub-tab {
  font-size: 13px;
  color: var(--t-fg-333);
  background: transparent;
  border-radius: 8px;
  padding: 5px 10px;
  white-space: nowrap;
}

.sub-tab.on {
  background: #fcc82b;
  color: var(--t-fg-1a1a1a);
  font-weight: 600;
}

.order-list {
  padding: 10px 12px;
}

.order-card {
  background: var(--t-bg-f6f6f6);
  border-radius: 12px;
  padding: 14px;
  margin-bottom: 10px;
}

.oc-head {
  display: flex;
  align-items: center;
  gap: 5px;
  padding-bottom: 11px;
  border-bottom: 1px solid #ececec;
}

.oc-sn {
  font-size: 12px;
  color: #666666;
}

.oc-status {
  margin-left: auto;
  font-size: 12px;
  font-weight: 600;
  color: #5b5b5b;
}

/* 进行中状态（待付款/转入中）用黄色强调，参考 iBox 订单卡 */
.oc-status.amber { color: #f5a623; }

.oc-countdown {
  font-size: 12px;
  color: var(--t-fg-666);
}

.oc-body {
  display: flex;
  gap: 12px;
  margin-top: 13px;
  align-items: stretch;
}

/* 缩略图统一 42×42 正方形（长图按中心裁切成方形），对齐 iBox 参考样式 */
.oc-img {
  width: 42px;
  height: 42px;
  border-radius: 8px;
  object-fit: cover;
  background: #f3f4f6;
  flex-shrink: 0;
}

/* 名称 + 时间两行，相对缩略图垂直居中（对齐 iBox 订单卡） */
.oc-goods {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-self: stretch;
}

.oc-name {
  font-size: 14px;
  color: #181818;
  font-weight: 600;
}

.oc-time-sub {
  font-size: 12px;
  color: #999999;
  margin-top: 7px;
}

.oc-foot {
  display: flex;
  justify-content: flex-end;
  align-items: baseline;
  gap: 6px;
  margin-top: 12px;
}

.oc-pay-label {
  font-size: 12px;
  color: #666666;
}

.oc-price {
  font-size: 16px;
  font-weight: 700;
  color: #000000;
}

.oc-price-sym {
  font-size: 12px;
  font-weight: 600;
}

.empty-box {
  padding: 40px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.empty-img {
  width: 150px;
  height: 135px;
  object-fit: contain;
  opacity: 0.6;
}

/* 与市场页空态一致：浅色用白底原图，深色用透明底图，避免白底方块突兀 */
.empty-img-dark { display: none; }
[data-theme="dark"] .empty-img-light { display: none; }
[data-theme="dark"] .empty-img-dark { display: block; }

.empty-text {
  margin-top: 8px;
  font-size: 13px;
  color: #b6b6b6;
}

.toast {
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 0, 0, 0.75);
  color: var(--t-fg-fff);
  font-size: 14px;
  padding: 10px 20px;
  border-radius: 8px;
  z-index: 99;
  max-width: 70%;
  text-align: center;
}
</style>
