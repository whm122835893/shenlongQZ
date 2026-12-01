<template>
  <div class="bp-page">
    <!-- 导航栏（原站 u-navbar：白底 44 高，返回 + 居中标题「批量购买」） -->
    <div class="bp-navbar">
      <div class="nav-left" @click="router.back()">
        <img class="back-ic dark-invert" :src="backBlack" alt="返回" />
      </div>
      <div class="nav-title">批量购买</div>
    </div>

    <div class="bp-body">
      <!-- 藏品卡片（原站：图 72×72 圆角 6，名称粗体 + 流通量/发行量灰字） -->
      <div class="bp-card">
        <div class="fp-row">
          <img class="fp-img" :src="product.listimg" :alt="product.name" />
          <div class="fp-info">
            <div class="fp-name">{{ product.name }}</div>
            <div class="fp-code">流通量{{ product.flux }}/发行量{{ product.total_num }}</div>
          </div>
        </div>
      </div>

      <!-- 支付方式 -->
      <div class="bp-card">
        <div class="fc-title">支付方式</div>
        <div class="pay-row">
          <div class="pr-left">
            <div class="pr-tag">A</div>
            <div class="pr-info">
              <div class="pr-name">钱包A</div>
              <div class="pr-desc">(安全便捷,交易更高效)</div>
            </div>
          </div>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="#FDBE40"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.2 14.5l-4-4 1.4-1.4 2.6 2.6 6-6 1.4 1.4-7.4 7.4z"/></svg>
        </div>
      </div>

      <!-- 购买数量（原站：标题 + 灰色说明「当前钱包最大支持 N 笔购买」 + 大号占位输入） -->
      <div class="bp-card">
        <div class="fc-title">购买数量</div>
        <div class="fc-tip">当前钱包最大支持 {{ product.batch_pay_num }} 笔购买</div>
        <input
          v-model="form.num"
          class="bp-input"
          type="number"
          placeholder="小于等于3"
          placeholder-class="bp-placeholder"
        />
      </div>

      <!-- 购买单价 -->
      <div class="bp-card">
        <div class="fc-title">购买单价</div>
        <div class="fc-tip">请输入可接受的最高单价（元）</div>
        <input
          v-model="form.price"
          class="bp-input"
          type="number"
          placeholder="请输入购买单价"
          placeholder-class="bp-placeholder"
        />
      </div>

      <!-- 最高支付总额（原站：灰卡，左标签右 ¥金额粗体） -->
      <div class="bp-card total-row">
        <span class="tr-label">最高支付总额</span>
        <span class="tr-val">¥{{ totalAmount }}</span>
      </div>
    </div>

    <!-- 底部警示条 + 立即购买（原站：粉底红字提示；左总额右按钮，禁用灰/可用黄） -->
    <div class="bp-warning">※请不要频繁锁单，否则会触发阶梯禁购规则</div>
    <div class="bp-footer">
      <div class="bf-left">
        <div class="bf-label">最高支付总额</div>
        <div class="bf-amount">¥{{ totalAmount }}</div>
      </div>
      <div class="bf-btn" :class="{ disabled: !canSubmit }" @click="onSubmit">立即购买</div>
    </div>

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { fastOrderNew } from '@/api'
import backBlack from '@/assets/images/common/back_black.png'

const router = useRouter()
const product = ref({})
const form = reactive({ num: '', price: '' })
const toast = ref('')
const submitting = ref(false)
let toastTimer = null

const totalAmount = computed(() => {
  const n = Number(form.num || 0)
  const p = Number(form.price || 0)
  // 原站初始显示 ¥0（无小数），输入后保留两位
  return String(Number((n * p).toFixed(2)))
})

const canSubmit = computed(() => !!(Number(form.num) > 0 && Number(form.price) > 0))

function showToast(text) {
  toast.value = text
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2000)
}

onMounted(() => {
  // 原站 goBatch：setStorageSync('marketProduct', product) 后进入本页
  const raw = localStorage.getItem('marketProduct') || sessionStorage.getItem('marketProduct')
  if (raw) {
    try {
      product.value = JSON.parse(raw)
    } catch (e) {
      product.value = {}
    }
  }
})

/** 立即购买（原站走验证码 + /api/order/pay/fastOrderNew，此处 Mock 成功） */
async function onSubmit() {
  if (!canSubmit.value || submitting.value) return
  submitting.value = true
  try {
    const res = await fastOrderNew({
      goods_id: product.value.id,
      goods_type: '2',
      num: form.num,
      price: form.price,
    })
    showToast(res.msg || '下单成功')
    setTimeout(() => router.back(), 1500)
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.bp-page {
  min-height: 100vh;
  background: var(--t-bg-fff);
  display: flex;
  flex-direction: column;
}

/* 导航栏 */
.bp-navbar {
  position: relative;
  height: 44px;
  background: var(--t-bg-fff);
  display: flex;
  align-items: center;
  flex-shrink: 0;
}
.nav-left {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  padding: 0 13px;
  display: flex;
  align-items: center;
}
.back-ic {
  width: 8px;
  height: 14px;
}
.nav-title {
  width: 208px;
  margin: 0 auto;
  text-align: center;
  font-size: 17px;
  font-weight: 500;
  color: var(--t-fg-000);
}

/* 内容区（原站 .buy-body 同款：pt 8 pb 12 plr 16，卡片 #f6f6f6 圆角 8） */
.bp-body {
  padding: 8px 16px 12px;
}
.bp-card {
  margin-bottom: 10px;
  padding: 14px 12px;
  background: var(--t-bg-f6f6f6);
  border-radius: 8px;
  box-sizing: border-box;
}
.fp-row {
  display: flex;
}
.fp-img {
  width: 72px;
  height: 72px;
  border-radius: 6px;
  flex-shrink: 0;
  margin-right: 10px;
  background: #f3f4f6;
  object-fit: cover;
}
.fp-info {
  min-width: 0;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.fp-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--t-fg-0d0d0d);
  line-height: 1.4;
}
.fp-code {
  margin-top: 4px;
  font-size: 12px;
  color: var(--t-fg-999);
  line-height: 1.4;
}
.fc-title {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: var(--t-fg-0d0d0d);
}
.fc-tip {
  margin-top: 8px;
  font-size: 11px;
  color: var(--t-fg-999);
  line-height: 1.4;
}
.bp-input {
  margin-top: 8px;
  width: 100%;
  border: none;
  background: transparent;
  font-size: 20px;
  color: var(--t-fg-0d0d0d);
  outline: none;
}
.bp-input::placeholder {
  color: #c8c8cc;
}

/* 支付方式行 */
.pay-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 0 4px;
  min-height: 45px;
  box-sizing: border-box;
}
.pr-left {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
}
.pr-tag {
  width: 29px;
  height: 29px;
  border-radius: 50%;
  background: #e7e7e7;
  color: var(--t-fg-666);
  font-size: 13px;
  font-weight: 600;
  flex-shrink: 0;
  margin-right: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.pr-info {
  min-width: 0;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.pr-name {
  font-size: 14px;
  color: var(--t-fg-0d0d0d);
  line-height: 1.4;
}
.pr-desc {
  margin-top: 2px;
  font-size: 11px;
  color: var(--t-fg-999);
  line-height: 1.4;
}

/* 最高支付总额行 */
.total-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.tr-label {
  font-size: 13px;
  color: var(--t-fg-0d0d0d);
}
.tr-val {
  font-size: 14px;
  font-weight: 700;
  color: var(--t-fg-0d0d0d);
}

/* 警示条 */
.bp-warning {
  position: fixed;
  left: 0;
  right: 0;
  bottom: calc(62px + env(safe-area-inset-bottom));
  z-index: 9;
  padding: 8px 16px;
  background: #fff0f0;
  color: #e54545;
  font-size: 11px;
  line-height: 1.5;
  box-sizing: border-box;
}

/* 底部（原站：左 最高支付总额 ¥0，右 立即购买按钮 高 49 圆角 10） */
.bp-footer {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 10;
  min-height: 62px;
  padding: 8px 16px calc(8px + env(safe-area-inset-bottom));
  background: var(--t-bg-fff);
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.bf-label {
  font-size: 11px;
  color: var(--t-fg-999);
}
.bf-amount {
  margin-top: 2px;
  font-size: 18px;
  font-weight: 700;
  color: var(--t-fg-0d0d0d);
}
.bf-btn {
  width: 180px;
  height: 49px;
  background: #fbc82b;
  border-radius: 10px;
  color: var(--t-fg-000);
  font-size: 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}
.bf-btn.disabled {
  background: #c8c8cc;
  color: var(--t-fg-fff);
}

/* Toast */
.toast {
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 0, 0, 0.75);
  color: var(--t-fg-fff);
  font-size: 14px;
  padding: 10px 18px;
  border-radius: 8px;
  z-index: 999;
}
</style>
