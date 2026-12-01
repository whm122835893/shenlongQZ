<template>
  <div class="ob-page">
    <!-- 导航 -->
    <div class="ob-nav">
      <div class="nav-arrow" @click="router.back()">
        <svg class="dark-invert" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1a1a1a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
      </div>
      <div class="nav-title">确认订单</div>
    </div>

    <!-- 商品卡 -->
    <div class="goods-card">
      <img class="gc-img" :src="goods.main_image" :alt="goods.name" />
      <div class="gc-info">
        <div class="gc-name">{{ goods.name }}</div>
        <div class="gc-sub">#限量 {{ goods.total_num }}</div>
      </div>
    </div>

    <!-- 寄存地址 -->
    <div class="addr-card">
      <div class="addr-row">
        <span class="addr-label">寄存地址</span>
        <span class="addr-value">{{ walletAddr }}</span>
      </div>
      <div class="addr-desc">
        平台为您创建的数字钱包账户，用于帮助您存储数字藏品，除法律法规及本协议约定的情况外，平台不会干涉您的账户。
      </div>
    </div>

    <!-- 支付方式 -->
    <div class="pay-card">
      <div class="pay-title">支付方式</div>
      <div class="pay-item" @click="payType = 'wallet'">
        <div class="pay-icon">F</div>
        <div class="pay-info">
          <div class="pay-name">钱包F</div>
          <div class="pay-sub">（安全便捷，交易更高效）</div>
        </div>
        <div class="pay-check" :class="{ on: payType === 'wallet' }"></div>
      </div>
    </div>

    <!-- 应付金额 -->
    <div class="amount-bar">
      <span class="amount-label">应付金额</span>
      <span class="amount-value">¥{{ payAmount }}</span>
    </div>

    <!-- 购买数量 -->
    <div class="num-card">
      <div>
        <div class="num-title">购买数量</div>
        <div class="num-sub">单个ID限购100份</div>
      </div>
      <div class="num-ctl">
        <button class="num-btn" :disabled="num <= 1" @click="num--">-</button>
        <span class="num-val">{{ num }}</span>
        <button class="num-btn" :disabled="num >= maxNum" @click="num++">+</button>
      </div>
    </div>

    <!-- 底部栏 -->
    <div class="ob-footer">
      <div class="lock-tip">※请不要频繁锁单，否则会触发阶梯禁购规则</div>
      <div class="footer-main">
        <div class="footer-amount">
          <div class="fa-label">应付金额</div>
          <div class="fa-value">¥{{ payAmount }}</div>
        </div>
        <button class="buy-btn" @click="onSubmit">立即购买</button>
      </div>
    </div>

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { createOrder, getProductDetail, getUserInfo } from '@/api'
import { checkEntitlement, consumeEntitlement } from '@/utils/drawEntitlement'

const route = useRoute()
const router = useRouter()
const goods = ref({})
const num = ref(1)
const maxNum = ref(100)
const payType = ref('wallet')
const walletAddr = ref('')
const toast = ref('')
let toastTimer = null

const payAmount = computed(() => {
  const p = Number(goods.value.price || 0)
  return (p * num.value).toFixed(2)
})

function showToast(text) {
  toast.value = text
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2000)
}

onMounted(async () => {
  const [detailRes, userRes] = await Promise.all([
    getProductDetail(route.query.id, route.query.batch_id),
    getUserInfo(),
  ])
  if (detailRes.code === 1) goods.value = detailRes.data
  if (userRes.code === 1) {
    // 原站展示脱敏钱包地址（如 0x29c9...447）
    const addr = userRes.data.userinfo?.wallet_address || '0x29c9a04a2fb8d7b3dd628254258e17a4bd6dc447'
    walletAddr.value = maskAddr(addr)
  }
})

function maskAddr(addr) {
  if (!addr) return ''
  return `${addr.slice(0, 6)}...${addr.slice(-3)}`
}

async function onSubmit() {
  // 最后一道防线：直接跳 URL 到本页也需校验中签权益
  const chk = checkEntitlement(route.query.id, route.query.batch_id)
  if (!chk.ok) {
    showToast(chk.reason)
    return
  }
  const res = await createOrder({ goods_id: route.query.id, batch_id: route.query.batch_id, num: num.value, pay_type: 4 })
  if (res.code === 1) {
    // 权益已使用（单账号最多中签 1 次 → 仅 1 次首发购）
    consumeEntitlement(route.query.id, route.query.batch_id)
    showToast('下单成功')
    setTimeout(() => {
      router.replace({ path: '/pages/order/list', query: { current: 0 } })
    }, 1200)
  } else {
    showToast(res.msg || '下单失败')
  }
}
</script>

<style scoped>
.ob-page {
  min-height: 100vh;
  background: var(--t-bg-fff);
  padding-bottom: 120px;
}

.ob-nav {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 44px;
}

.nav-arrow {
  position: absolute;
  left: 12px;
  display: flex;
}

.nav-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--t-fg-1a1a1a);
}

/* 商品卡 */
.goods-card {
  margin: 8px 12px 0;
  background: var(--t-bg-f7f8fa);
  border-radius: 10px;
  padding: 14px;
  display: flex;
  gap: 12px;
  align-items: center;
}

.gc-img {
  width: 64px;
  height: 64px;
  border-radius: 8px;
  object-fit: cover;
}

.gc-name {
  font-size: 16px;
  font-weight: 600;
  color: var(--t-fg-1a1a1a);
}

.gc-sub {
  font-size: 12px;
  color: var(--t-fg-999);
  margin-top: 8px;
}

/* 寄存地址 */
.addr-card {
  margin: 12px 12px 0;
  padding: 4px 0;
}

.addr-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.addr-label {
  font-size: 14px;
  color: var(--t-fg-333);
}

.addr-value {
  font-size: 13px;
  color: var(--t-fg-1a1a1a);
  font-weight: 600;
}

.addr-desc {
  font-size: 11px;
  color: var(--t-fg-c0c4cc);
  line-height: 17px;
  margin-top: 6px;
}

/* 支付方式 */
.pay-card {
  margin: 16px 12px 0;
  background: var(--t-bg-f7f8fa);
  border-radius: 10px;
  padding: 14px;
}

.pay-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--t-fg-1a1a1a);
  margin-bottom: 12px;
}

.pay-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.pay-icon {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #dcdfe6;
  color: var(--t-fg-909399);
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pay-info {
  flex: 1;
}

.pay-name {
  font-size: 14px;
  color: var(--t-fg-1a1a1a);
}

.pay-sub {
  font-size: 11px;
  color: var(--t-fg-999);
  margin-top: 3px;
}

.pay-check {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 1.5px solid var(--t-bd-dcdfe6);
}

.pay-check.on {
  background: #ffc833;
  border-color: #ffc833;
  position: relative;
}

.pay-check.on::after {
  content: '';
  position: absolute;
  left: 6px;
  top: 3px;
  width: 5px;
  height: 9px;
  border: solid var(--t-bg-fff);
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

/* 应付金额 */
.amount-bar {
  margin: 16px 12px 0;
  background: var(--t-bg-f7f8fa);
  border-radius: 10px;
  padding: 16px 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.amount-label {
  font-size: 14px;
  color: var(--t-fg-999);
}

.amount-value {
  font-size: 16px;
  font-weight: 700;
  color: var(--t-fg-1a1a1a);
}

/* 购买数量 */
.num-card {
  margin: 16px 12px 0;
  background: var(--t-bg-f7f8fa);
  border-radius: 10px;
  padding: 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.num-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--t-fg-1a1a1a);
}

.num-sub {
  font-size: 11px;
  color: var(--t-fg-999);
  margin-top: 6px;
}

.num-ctl {
  display: flex;
  align-items: center;
  gap: 16px;
}

.num-btn {
  width: 28px;
  height: 28px;
  font-size: 18px;
  color: var(--t-fg-606266);
  display: flex;
  align-items: center;
  justify-content: center;
}

.num-btn:disabled {
  color: #dcdfe6;
}

.num-val {
  font-size: 15px;
  color: var(--t-fg-1a1a1a);
  min-width: 20px;
  text-align: center;
}

/* 底部栏 */
.ob-footer {
  position: fixed;
  left: 50%;
  transform: translateX(-50%);
  bottom: 0;
  width: 100%;
  max-width: 480px;
  background: var(--t-bg-fff);
  z-index: 20;
}

.lock-tip {
  background: #fdf0f0;
  color: #e64340;
  font-size: 12px;
  padding: 8px 16px;
}

.footer-main {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px;
}

.fa-label {
  font-size: 13px;
  color: var(--t-fg-999);
}

.fa-value {
  font-size: 19px;
  font-weight: 700;
  color: var(--t-fg-1a1a1a);
  margin-top: 4px;
}

.buy-btn {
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
