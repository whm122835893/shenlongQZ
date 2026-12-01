<template>
  <div class="od-page">
    <!-- 导航：返回 + 状态 + 倒计时 -->
    <div class="od-nav">
      <div class="nav-arrow" @click="router.back()">
        <svg class="dark-invert" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1a1a1a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
      </div>
      <div class="nav-center">
        <svg v-if="order.order_status === 1" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#e6a23c" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>
        <span class="nav-status">{{ statusText }}</span>
        <span v-if="order.order_status === 1" class="nav-countdown">{{ countdownText }}</span>
      </div>
    </div>

    <!-- 商品卡 -->
    <div class="goods-card">
      <img class="gc-img" :src="order.goods_cover_image" :alt="order.goods_name" />
      <div class="gc-name">{{ order.goods_name }}</div>
    </div>

    <!-- 金额数量 -->
    <div class="info-card">
      <div class="info-row">
        <span class="ir-label">订单金额:</span>
        <span class="ir-price">¥{{ order.total_price }}</span>
      </div>
      <div class="info-row">
        <span class="ir-label">订单数量:</span>
        <span class="ir-value">{{ order.num }}</span>
      </div>
    </div>

    <!-- 订单信息 -->
    <div class="info-card">
      <div class="info-row">
        <span class="ir-label">订单编号:</span>
        <span class="ir-value">{{ order.order_sn }}</span>
      </div>
      <div class="info-row">
        <span class="ir-label">订单状态:</span>
        <span class="ir-value">{{ statusText }}</span>
      </div>
      <div class="info-row">
        <span class="ir-label">下单时间:</span>
        <span class="ir-value">{{ fmtTime(order.createtime) }}</span>
      </div>
    </div>

    <!-- 说明 -->
    <div class="desc-card">
      <div class="desc-title">说明:</div>
      <div class="desc-item">1.超时未支付，系统会自动取消。</div>
      <div class="desc-item">2.同一账号一段时间内累计取消3次订单，将会被限购一段时间。</div>
    </div>

    <!-- 底部按钮 -->
    <div v-if="order.order_status === 1" class="od-footer">
      <button class="btn-cancel" @click="onCancel">取消订单</button>
      <button class="btn-pay" @click="onPay">立即付款</button>
    </div>

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { cancelOrder, getOrderDetail } from '@/api'

const route = useRoute()
const router = useRouter()
const order = ref({})
const toast = ref('')
let toastTimer = null
let tickTimer = null
const nowTs = ref(Math.floor(Date.now() / 1000))

const statusText = computed(() => {
  const map = { 1: '待支付', 2: '已完成', 3: '进行中', 4: '已取消' }
  return map[order.value.order_status] || ''
})

const countdownText = computed(() => {
  const remain = order.value.createtime + (order.value.pay_expire || 300) - nowTs.value
  if (remain <= 0) return '00:00'
  const m = Math.floor(remain / 60)
  const s = remain % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
})

function showToast(text) {
  toast.value = text
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2000)
}

onMounted(async () => {
  const res = await getOrderDetail(route.query.id)
  if (res.code === 1) order.value = res.data
  tickTimer = setInterval(() => (nowTs.value = Math.floor(Date.now() / 1000)), 1000)
})

onUnmounted(() => clearInterval(tickTimer))

function fmtTime(ts) {
  if (!ts) return ''
  const d = new Date(ts * 1000)
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

async function onCancel() {
  const res = await cancelOrder(route.query.id)
  if (res.code === 1) {
    showToast('取消成功')
    order.value.order_status = 4
  } else {
    showToast(res.msg || '取消失败')
  }
}

function onPay() {
  showToast('支付功能将在后续页面任务中实现')
}
</script>

<style scoped>
.od-page {
  min-height: 100vh;
  background: var(--t-bg-f5f6f8);
  padding-bottom: 100px;
}

.od-nav {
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

.nav-center {
  display: flex;
  align-items: center;
  gap: 6px;
}

.nav-status {
  font-size: 16px;
  font-weight: 600;
  color: var(--t-fg-1a1a1a);
}

.nav-countdown {
  font-size: 14px;
  color: var(--t-fg-666);
}

.goods-card {
  margin: 10px 12px 0;
  background: var(--t-bg-f7f8fa);
  border-radius: 10px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 14px;
}

.gc-img {
  width: 56px;
  height: 56px;
  border-radius: 8px;
  object-fit: cover;
}

.gc-name {
  font-size: 16px;
  font-weight: 600;
  color: var(--t-fg-1a1a1a);
}

.info-card {
  margin: 12px 12px 0;
  background: var(--t-bg-f7f8fa);
  border-radius: 10px;
  padding: 6px 16px;
}

.info-row {
  display: flex;
  align-items: center;
  padding: 12px 0;
}

.ir-label {
  font-size: 14px;
  color: var(--t-fg-333);
}

.ir-price {
  margin-left: 8px;
  font-size: 15px;
  font-weight: 700;
  color: var(--t-fg-1a1a1a);
}

.ir-value {
  margin-left: 8px;
  font-size: 14px;
  color: var(--t-fg-1a1a1a);
}

.desc-card {
  margin: 12px 12px 0;
  background: var(--t-bg-f7f8fa);
  border-radius: 10px;
  padding: 14px 16px;
}

.desc-title {
  font-size: 13px;
  color: var(--t-fg-333);
  margin-bottom: 6px;
}

.desc-item {
  font-size: 12px;
  color: var(--t-fg-999);
  line-height: 20px;
}

.od-footer {
  position: fixed;
  left: 50%;
  transform: translateX(-50%);
  bottom: 0;
  width: 100%;
  max-width: 480px;
  background: var(--t-bg-fff);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.04);
  z-index: 20;
}

.btn-cancel {
  width: 150px;
  height: 46px;
  border-radius: 23px;
  border: 1px solid var(--t-bd-dcdfe6);
  font-size: 15px;
  color: var(--t-fg-1a1a1a);
  background: var(--t-bg-fff);
}

.btn-pay {
  width: 220px;
  height: 46px;
  border-radius: 23px;
  background: #ffc833;
  font-size: 16px;
  font-weight: 600;
  color: var(--t-fg-1a1a1a);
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
