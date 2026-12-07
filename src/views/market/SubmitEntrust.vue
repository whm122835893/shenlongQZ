<template>
  <div class="se-page">
    <!-- 顶部导航（原站 title=委托购买） -->
    <div class="se-header">
      <div class="se-back" @click="goBack">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
          <path d="M15 5 L8 12 L15 19" stroke="#333" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
      <div class="se-title">委托购买</div>
    </div>

    <div class="se-body">
      <!-- 委托价格 -->
      <div class="se-card">
        <div class="se-price-label">最高委托价￥</div>
        <div class="se-label">委托价格</div>
        <div class="se-price-row">
          <span class="se-yen">￥</span>
          <input v-model="price" class="se-price-input" type="number" inputmode="decimal" placeholder="请输入价格" />
        </div>
      </div>

      <!-- 委托数量：文字与数字同一排（原站实测 space-between 单行） -->
      <div class="se-card se-qty-card">
        <div class="se-qty-row">
          <div class="se-qty-label">委托数量</div>
          <div class="se-stepper">
            <div class="se-step-icon" :class="{ disabled: qty <= 1 }" @click="dec">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none"><path d="M5 12 H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
            </div>
            <input v-model.number="qty" class="se-step-input" type="number" inputmode="numeric" />
            <div class="se-step-icon" @click="inc">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none"><path d="M5 12 H19 M12 5 V19" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
            </div>
          </div>
        </div>
      </div>

      <!-- 支付方式 -->
      <div class="se-card">
        <div class="se-label">支付方式</div>
        <div class="se-pay" @click="paySelected = true">
          <div class="se-pay-logo">A</div>
          <div class="se-pay-name">汇付</div>
          <div class="se-pay-check">
            <svg v-if="paySelected" viewBox="0 0 24 24" width="16" height="16" fill="none">
              <circle cx="12" cy="12" r="10" stroke="#ffc833" stroke-width="2" />
              <path d="M7 12 L11 16 L17 9" stroke="#ffc833" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <svg v-else viewBox="0 0 24 24" width="16" height="16" fill="none">
              <circle cx="12" cy="12" r="10" stroke="#ccc" stroke-width="2" />
            </svg>
          </div>
        </div>
      </div>

      <!-- 预计收入 -->
      <div class="se-card se-income">
        <div class="se-label">预计收入</div>
        <div class="se-income-row">
          <span>总售价：</span><span class="se-income-val">¥{{ totalText }}</span>
        </div>
        <div class="se-income-row">
          <span>综合服务费 (0%)：</span><span class="se-income-val">- ¥0</span>
        </div>
        <div class="se-income-row">
          <span>藏品服务费 (0.00%)：</span><span class="se-income-val">- ¥0.00</span>
        </div>
      </div>

      <!-- 委托说明 -->
      <div class="se-card se-note-card">
        <div class="se-label">委托说明</div>
      </div>
    </div>

    <!-- 底部合计 + 预付 -->
    <div class="se-footer">
      <div class="se-total">
        <span>合计：</span><span class="se-total-val">￥{{ totalText }}</span>
      </div>
      <div class="se-pay-btn" :class="{ enabled: canPay }" @click="onPay">预付</div>
    </div>

    <div v-if="toast" class="se-toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const price = ref('')
const qty = ref(1)
const paySelected = ref(true)
const toast = ref('')

const totalText = computed(() => {
  const p = parseFloat(price.value)
  if (!p || isNaN(p)) return '--'
  return (p * qty.value).toFixed(2)
})
const canPay = computed(() => parseFloat(price.value) > 0 && paySelected.value)

function dec() {
  if (qty.value > 1) qty.value--
}
function inc() {
  qty.value++
}
function onPay() {
  if (!canPay.value) {
    toast.value = '请输入委托价格'
    setTimeout(() => (toast.value = ''), 1500)
    return
  }
  toast.value = '预付成功'
  setTimeout(() => (toast.value = ''), 1500)
}
function goBack() {
  router.back()
}
</script>

<style scoped>
.se-page {
  min-height: 100vh;
  box-sizing: border-box;
  background: var(--t-bg-fff);
  padding-top: env(safe-area-inset-top);
  padding-bottom: 90px;
}
.se-header {
  display: flex;
  align-items: center;
  height: 56px;
  padding: 0 16px;
  position: relative;
}
.se-back {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.se-title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font-size: 16px;
  font-weight: 600;
  color: var(--t-fg-111);
}
.se-body {
  padding: 0 12px;
}
.se-card {
  background: var(--t-bg-f7f7f7);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
}
.se-price-label {
  font-size: 12px;
  color: var(--t-fg-999);
  margin-bottom: 4px;
}
.se-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--t-fg-111);
  margin-bottom: 12px;
}
.se-price-row {
  display: flex;
  align-items: center;
  gap: 6px;
}
.se-yen {
  font-size: 18px;
  color: var(--t-fg-111);
}
.se-price-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 15px;
  color: var(--t-fg-333);
}
.se-price-input::placeholder {
  color: var(--t-fg-aaa);
}
/* 委托数量卡片：原站 padding 10px，内部行 space-between 单行（文字 + 步进器同排） */
.se-qty-card {
  padding: 10px;
}
.se-qty-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 33px;
}
.se-qty-label {
  font-size: 15px;
  font-weight: 600;
  color: var(--t-fg-111);
}
/* 步进器：原站为无背景图标 12px + 数字输入框 35×30 */
.se-stepper {
  display: flex;
  align-items: center;
  gap: 2px;
}
.se-step-icon {
  width: 22px;
  height: 22px;
  box-sizing: border-box;
  background: var(--t-bg-f6f6f6);
  border-radius: 4px;
  color: var(--t-fg-666);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.se-step-icon.disabled {
  color: var(--t-fg-bbb);
}
.se-step-input {
  width: 35px;
  height: 30px;
  box-sizing: border-box;
  border: none;
  outline: none;
  background: var(--t-bg-f6f6f6);
  text-align: center;
  font-size: 15px;
  color: var(--t-fg-111);
  -moz-appearance: textfield;
}
.se-step-input::-webkit-inner-spin-button,
.se-step-input::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
.se-step-val {
  width: 44px;
  height: 30px;
  background: var(--t-bg-fff);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: var(--t-fg-333);
}
.se-pay {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.se-pay-logo {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #333;
  color: var(--t-fg-fff);
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
}
.se-pay-name {
  flex: 1;
  font-size: 14px;
  color: var(--t-fg-333);
}
.se-pay-check {
  width: 20px;
  height: 20px;
}
.se-income-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--t-fg-666);
  padding: 6px 0;
}
.se-income-row:first-of-type {
  margin-top: 4px;
}
.se-income-val {
  color: var(--t-fg-111);
}
.se-note-card {
  min-height: 70px;
}
.se-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 74px;
  background: var(--t-bg-fff);
  border-top: 1px solid var(--t-bd-f0f0f0);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
}
.se-total {
  font-size: 14px;
  color: var(--t-fg-333);
}
.se-total-val {
  font-size: 16px;
  font-weight: 600;
}
.se-pay-btn {
  width: 171px;
  height: 47px;
  background: #ccc;
  color: var(--t-fg-fff);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  font-weight: 600;
}
.se-pay-btn.enabled {
  background: #ffc833;
}
.se-toast {
  position: fixed;
  bottom: 100px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.75);
  color: var(--t-fg-fff);
  padding: 10px 20px;
  border-radius: 6px;
  font-size: 14px;
}
</style>
