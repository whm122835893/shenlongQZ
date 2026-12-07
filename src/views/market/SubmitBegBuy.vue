<template>
  <div class="sbb-page">
    <!-- 顶部导航（原站 title=发起求购） -->
    <div class="sbb-header">
      <div class="sbb-back" @click="goBack">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
          <path d="M15 5 L8 12 L15 19" stroke="#333" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
      <div class="sbb-title">发起求购</div>
    </div>

    <div class="sbb-body">
      <!-- 求购价格 -->
      <div class="sbb-card">
        <div class="sbb-label">求购价格</div>
        <div class="sbb-price-row">
          <span class="sbb-yen">￥</span>
          <input v-model="price" class="sbb-price-input" type="number" inputmode="decimal" placeholder="请输入价格" />
        </div>
      </div>

      <!-- 求购数量：文字与数字同一排（原站实测 space-between 单行） -->
      <div class="sbb-card sbb-qty-card">
        <div class="sbb-qty-row">
          <div class="sbb-qty-label">求购数量</div>
          <div class="sbb-stepper">
            <div class="sbb-step-icon" :class="{ disabled: qty <= 1 }" @click="dec">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none"><path d="M5 12 H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
            </div>
            <input v-model.number="qty" class="sbb-step-input" type="number" inputmode="numeric" />
            <div class="sbb-step-icon" @click="inc">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none"><path d="M5 12 H19 M12 5 V19" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
            </div>
          </div>
        </div>
      </div>

      <!-- 支付方式 -->
      <div class="sbb-card">
        <div class="sbb-label">支付方式</div>
        <div class="sbb-pay" @click="paySelected = true">
          <div class="sbb-pay-logo">A</div>
          <div class="sbb-pay-name">汇付</div>
          <div class="sbb-pay-check" :class="{ checked: paySelected }">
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

      <!-- 求购说明 -->
      <div class="sbb-card sbb-note-card">
        <div class="sbb-label">求购说明</div>
        <div class="sbb-note">
          <div>1.如果自发起求购订单后，一周内没有成交，将会自动退款。</div>
          <div>2.预付成功后，可在「我的-求购订单」中取消订单。</div>
          <div>3.成交顺序以发起求购成功的时间，顺序成交。</div>
          <div>4.求购期间成交，无法撤销。</div>
        </div>
      </div>
    </div>

    <!-- 底部合计 + 预付 -->
    <div class="sbb-footer">
      <div class="sbb-total">
        <span>合计：</span><span class="sbb-total-val">￥{{ totalText }}</span>
      </div>
      <div class="sbb-pay-btn" :class="{ enabled: canPay }" @click="onPay">预付</div>
    </div>

    <div v-if="toast" class="sbb-toast">{{ toast }}</div>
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
    toast.value = '请输入求购价格'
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
.sbb-page {
  min-height: 100vh;
  box-sizing: border-box;
  background: var(--t-bg-fff);
  padding-top: env(safe-area-inset-top);
  padding-bottom: 90px;
}
.sbb-header {
  display: flex;
  align-items: center;
  height: 56px;
  padding: 0 16px;
  position: relative;
}
.sbb-back {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.sbb-title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font-size: 16px;
  font-weight: 600;
  color: var(--t-fg-111);
}
.sbb-body {
  padding: 0 12px;
}
.sbb-card {
  background: var(--t-bg-f7f7f7);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
}
.sbb-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--t-fg-111);
  margin-bottom: 12px;
}
.sbb-price-row {
  display: flex;
  align-items: center;
  gap: 6px;
}
.sbb-yen {
  font-size: 18px;
  color: var(--t-fg-111);
}
.sbb-price-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 15px;
  color: var(--t-fg-333);
}
.sbb-price-input::placeholder {
  color: var(--t-fg-aaa);
}
/* 求购数量卡片：原站 padding 10px，内部行 space-between 单行（文字 + 步进器同排） */
.sbb-qty-card {
  padding: 10px;
}
.sbb-qty-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 33px;
}
.sbb-qty-label {
  font-size: 15px;
  font-weight: 600;
  color: var(--t-fg-111);
}
/* 步进器：原站为无背景图标 12px + 数字输入框 35×30 */
.sbb-stepper {
  display: flex;
  align-items: center;
  gap: 2px;
}
.sbb-step-icon {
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
.sbb-step-icon.disabled {
  color: var(--t-fg-bbb);
}
.sbb-step-input {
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
.sbb-step-input::-webkit-inner-spin-button,
.sbb-step-input::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
.sbb-pay {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.sbb-pay-logo {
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
.sbb-pay-name {
  flex: 1;
  font-size: 14px;
  color: var(--t-fg-333);
}
.sbb-pay-check {
  width: 20px;
  height: 20px;
}
.sbb-note-card {
  padding-bottom: 6px;
}
.sbb-note {
  font-size: 12px;
  color: var(--t-fg-999);
  line-height: 1.9;
}
.sbb-note div {
  margin-bottom: 2px;
}
.sbb-footer {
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
.sbb-total {
  font-size: 14px;
  color: var(--t-fg-333);
}
.sbb-total-val {
  font-size: 16px;
  font-weight: 600;
}
.sbb-pay-btn {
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
.sbb-pay-btn.enabled {
  background: #ffc833;
}
.sbb-toast {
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
