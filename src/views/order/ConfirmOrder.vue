<template>
  <div class="co-page">
    <div class="nav-bar">
      <div class="nav-back" @click="router.back()">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1a1a1a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
      </div>
      <div class="nav-title">确认订单</div>
    </div>

    <div class="co-body">
      <!-- 藏品卡片：图 + 名称/编号 + 存储地址 + 说明 -->
      <div class="card">
        <div class="goods-top">
          <img class="g-img" :src="info.product?.main_image" :alt="info.product?.name" />
          <div class="g-info">
            <div class="g-name">{{ info.product?.name }}</div>
            <div class="g-code">#{{ info.user_collection?.collection_code || '—' }}/{{ info.product?.total_num || '—' }}</div>
          </div>
        </div>
        <div class="g-divider"></div>
        <div class="addr-row">
          <span class="addr-label">存储地址</span>
          <span class="addr-val">{{ info.user_collection?.user_hash_text || info.user_collection?.user_hash }}</span>
          <svg class="copy-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#999" stroke-width="2" @click="onCopy"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>
        </div>
        <div class="addr-desc">该钱包账户由平台代理创建，帮助您存储数字藏品，完成线上寄售。未经您的允许，平台不会干预该账户的任何信息。</div>
      </div>

      <!-- 支付方式 -->
      <div class="card">
        <div class="card-title">支付方式</div>
        <div class="pay-row">
          <span class="pay-badge">{{ payWay.letter }}</span>
          <span class="pay-name">{{ payWay.name }}（安全便捷,交易更高效）</span>
          <svg class="pay-check" viewBox="0 0 24 24" width="18" height="18"><circle cx="12" cy="12" r="10" fill="#FCC843"/><path d="M7.5 12.5l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
      </div>

      <!-- 应付金额 -->
      <div class="card amount-card">
        <span class="amount-label">应付金额</span>
        <span class="amount-val">¥ {{ price }}</span>
      </div>

      <!-- 服务须知 -->
      <div class="card agree-card">
        <span class="radio" :class="{ on: agree }" @click="agree = !agree">
          <svg v-if="agree" viewBox="0 0 24 24" width="12" height="12"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <span class="agree-text">我已同意彪子文创<span class="agree-link" @click.stop="goAgreement">《服务协议》</span></span>
      </div>
    </div>

    <!-- 阶梯禁购提示（原站 iBox：粉底红字，贴在结算栏上方） -->
    <div class="lock-tip">※请不要频繁锁单，否则会触发阶梯禁购规则</div>

    <!-- 底部结算栏：左应付金额，右立即购买 -->
    <div class="co-footer">
      <div class="f-left">
        <div class="f-label">应付金额</div>
        <div class="f-price">¥ {{ price }}</div>
      </div>
      <div class="f-btn" @click="onSubmit">立即购买</div>
    </div>

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getMarketDetail, createMarketOrder } from '@/api'

const route = useRoute()
const router = useRouter()

const info = ref({})
const agree = ref(false)
const submitting = ref(false)
const toast = ref('')
let toastTimer = null

function showToast(text) {
  toast.value = text
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2000)
}

// 支付方式：原站 income_type 含 huifu → 钱包F（信符），当前仅此一种
const payWay = computed(() => ({ letter: 'F', name: '钱包F' }))
const price = computed(() => Number(info.value.price || 0).toFixed(2))

function onCopy() {
  navigator.clipboard?.writeText(info.value.user_collection?.user_hash || '').catch(() => {})
  showToast('复制成功')
}

function goAgreement() {
  router.push({ path: '/pages/webview/webview', query: { url: 'usageterms', name: '服务协议' } })
}

/** 立即购买（对齐寄售详情原流程：CreateMarketOrder / 抢购走 Rush 接口） */
async function onSubmit() {
  if (submitting.value) return
  if (!agree.value) return showToast('请先同意《服务协议》')
  submitting.value = true
  try {
    const type = Number(route.query.type) || 1
    const res = await createMarketOrder(
      { market_goods_id: info.value.id, pay_type: 4, pay_way: 'huifu' },
      type === 2,
    )
    if (res.code === 1) {
      showToast('下单成功')
      setTimeout(() => router.replace('/pages/order/list'), 1200)
    } else {
      showToast(res.msg || '下单失败')
    }
  } finally {
    submitting.value = false
  }
}

onMounted(async () => {
  const res = await getMarketDetail(route.query.id)
  if (res.code !== 1) return showToast(res.msg || '已售出')
  const d = res.data
  info.value = { ...d, product: { ...(d.product || {}), price: d.price } }
})
</script>

<style scoped>
/* 页面白底；nav 与结算栏同白（对齐 iBox 确认订单页） */
.co-page {
  min-height: 100vh;
  box-sizing: border-box;
  background: var(--t-bg-fff);
  padding-top: env(safe-area-inset-top);
  padding-bottom: calc(86px + env(safe-area-inset-bottom));
}

.nav-bar {
  position: relative;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.nav-back { position: absolute; left: 16px; height: 44px; display: flex; align-items: center; }
.nav-title { font-size: 16px; font-weight: 600; color: var(--t-fg-111); }

.co-body { padding: 6px 12px 0; }

.card {
  background: var(--t-bg-f5f6f7);
  border-radius: 12px;
  padding: 14px;
  margin-bottom: 12px;
}

.goods-top { display: flex; gap: 12px; }
.g-img {
  width: 42px;
  height: 42px;
  border-radius: 8px;
  object-fit: cover;
  background: #ececec;
  flex-shrink: 0;
}
.g-info { display: flex; flex-direction: column; justify-content: center; gap: 6px; }
.g-name { font-size: 15px; font-weight: 600; color: var(--t-fg-111); }
.g-code { font-size: 12px; color: #999999; }

.g-divider { height: 1px; background: #e8e8e8; margin: 12px 0; }

.addr-row { display: flex; align-items: center; gap: 8px; }
.addr-label { font-size: 13px; color: #666666; flex-shrink: 0; }
.addr-val { font-size: 13px; color: var(--t-fg-111); font-weight: 500; flex: 1; }
.copy-icon { flex-shrink: 0; cursor: pointer; }
.addr-desc { font-size: 11px; color: #b0b0b0; line-height: 1.7; margin-top: 10px; }

.card-title { font-size: 15px; font-weight: 600; color: var(--t-fg-111); margin-bottom: 14px; }

.pay-row { display: flex; align-items: center; gap: 10px; }
.pay-badge {
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: #e4e4e9;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 700;
  color: var(--t-fg-111);
  flex-shrink: 0;
}
.pay-name { font-size: 14px; color: var(--t-fg-111); flex: 1; }
.pay-check { flex-shrink: 0; }

.amount-card { display: flex; align-items: center; justify-content: space-between; padding: 18px 14px; }
.amount-label { font-size: 14px; color: #666666; }
.amount-val { font-size: 16px; font-weight: 700; color: #000000; }

.agree-card { display: flex; align-items: center; gap: 10px; padding: 16px 14px; }
.radio {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1.5px solid #c8c8c8;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  cursor: pointer;
}
.radio.on { background: #fcc843; border-color: #fcc843; }
.agree-text { font-size: 13px; color: var(--t-fg-111); }
.agree-link { color: #e6a000; }

/* 阶梯禁购提示：粉底红字（对齐 iBox），固定在结算栏上方 */
.lock-tip {
  position: fixed;
  left: 0;
  right: 0;
  bottom: calc(72px + env(safe-area-inset-bottom));
  background: #fdeaea;
  color: #e64340;
  font-size: 12px;
  text-align: center;
  padding: 7px 0;
  z-index: 9;
}

/* 底部结算栏：左金额右按钮（对齐 iBox：黄底胶囊、黑字加粗） */
.co-footer {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--t-bg-fff);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px calc(10px + env(safe-area-inset-bottom));
  box-shadow: 0 -1px 0 #f0f0f0;
  z-index: 10;
}
.f-label { font-size: 12px; color: #999999; }
.f-price { font-size: 20px; font-weight: 700; color: #000000; margin-top: 2px; }
.f-btn {
  width: 160px;
  height: 44px;
  border-radius: 22px;
  background: #fcc843;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 600;
  color: var(--t-fg-111);
  cursor: pointer;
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
