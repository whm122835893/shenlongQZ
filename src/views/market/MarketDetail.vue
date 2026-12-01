<template>
  <div class="md-page">
    <!-- 顶部返回（原站 w-navbar navType="market"：67rpx 黑圆 #101010 + 白色返回箭头，悬浮透明） -->
    <div class="nav-back" @click="router.back()">
      <img class="back-ic" :src="backWhite" alt="返回" />
    </div>

    <!-- 展厅（原站 w-product-details-card：黑底 + border1/border2 双层相框 + swing 动画 + taizi 展台） -->
    <div class="show-room">
      <div class="frame">
        <div class="frame-inner"></div>
        <img class="frame-img" :src="product.main_image" :alt="product.name" />
      </div>
      <div class="pedestal"></div>
      <div class="gd-name">{{ shortName }}</div>
      <div class="limit-line">
        <span class="limit-tag">限量</span>
        <span class="limit-num">{{ product.total_num }}份</span>
      </div>

      <!-- 上链信息（原站 w-product-info-list：#1a1a1a 圆角13px 渐变描边，白字行） -->
      <div class="chain-box">
        <div v-for="row in infoRows" :key="row.key" class="chain-row">
          <span class="chain-label">{{ row.label }}</span>
          <span class="chain-value">{{ row.value }}</span>
          <img
            v-if="row.key === 'user_hash'"
            class="chain-copy"
            :src="copyDark"
            alt="复制"
            @click="onCopyHash"
          />
        </div>
      </div>
    </div>

    <!-- 内容区（原站 plr-16 mt-16） -->
    <div class="md-body">
      <!-- 创作者卡（原站 w-product-builder：白底，顶部直角——紧贴黑区） -->
      <div class="b-card br-top0">
        <div class="bc-head">
          <img class="bc-icon" :src="loginIcon" alt="" />
          <div>
            <div class="bc-cn">创作者</div>
            <div class="bc-en">ARTIST</div>
          </div>
        </div>
        <div class="bc-val">
          <img class="bc-avatar" :src="shenlongLogo" alt="发行方" />
          <span class="bc-name">彪子文创</span>
        </div>
      </div>

      <!-- 拥有者卡（原站：白底圆角16px，mt-8） -->
      <div class="b-card mt-8">
        <div class="bc-head">
          <img class="bc-icon" :src="loginIcon" alt="" />
          <div>
            <div class="bc-cn">拥有者</div>
            <div class="bc-en">OWNER</div>
          </div>
        </div>
        <div class="bc-val">
          <img class="bc-avatar" :src="shenlongLogo" alt="拥有者" />
          <span class="bc-name">彪子文创</span>
        </div>
      </div>

      <!-- 藏品须知（原站 w-product-buy-need：白底圆角16px mt-10） -->
      <div class="b-card mt-10">
        <div class="bc-head">
          <img class="bc-icon" :src="loginIcon" alt="" />
          <div>
            <div class="bc-cn">藏品须知</div>
            <div class="bc-en">NOTICE</div>
          </div>
        </div>
        <div class="notice-text">
          为更好服务平台的各位用户，特此公告数字藏品的二次交易细则。鉴于不同属性的数字艺术的二次交易细则各不相同，请各位用户务必仔细阅读并同意相关规则后进行相应操作，以免造成不必要的损失1.依照我国法律要求，特定条件下的数字藏品的二次交易不支持任何形式的变相炒作，我们坚决反对数字藏品炒作、场外交易、欺诈，或以任何其他非法、侵权方式使用的违规行为，请大家注意甄别上述涉嫌网络欺诈的行为及其相关风险。2.数字藏品为虚拟数字商品，仅限18周岁以上，60周岁以下且实名认证的中国大陆用户购买。3.本商品一经售出不支持退货。
        </div>
      </div>

      <!-- 版权图（原站 w-copyright：copyright.png 400rpx 居中） -->
      <div class="copyright-box">
        <img class="copyright-img" :src="copyrightImg" alt="版权" />
      </div>
    </div>

    <!-- 底部操作栏（原站 w-market-action：fixed 白底，状态按钮逻辑） -->
    <div class="market-action">
      <div class="ma-container">
        <template v-if="info.status === 1">
          <div class="ma-price">
            <span class="ma-symbol">￥</span>
            <span class="ma-num">{{ info.price }}</span>
          </div>
          <button class="ma-btn" @click="submitOrder(1)">立即购买</button>
        </template>
        <button v-else-if="info.status === 2" class="ma-btn ma-btn-disabled flex-1" disabled>
          已出售
        </button>
        <button v-else-if="info.status === 3" class="ma-btn ma-btn-disabled flex-1" disabled>
          已下架
        </button>
        <button
          v-else-if="info.status === 4 && info.rush_status !== 1"
          class="ma-btn ma-btn-disabled flex-1"
          disabled
        >
          抢购中
        </button>
        <button
          v-else-if="info.status === 4 && info.rush_status === 1"
          class="ma-btn flex-1"
          @click="submitOrder(2)"
        >
          抢购中
        </button>
      </div>
    </div>

    <!-- 确认下单弹窗（原站 u-popup mode=bottom：数字藏品订单信息 + 产品卡 + 付款方式 + 立即支付） -->
    <div v-if="showPop" class="pop-mask" @click.self="showPop = false">
      <div class="pop-body">
        <div class="pop-title">数字藏品订单信息</div>
        <div class="pop-sub">付款后将按平台到款顺序排队发放</div>

        <!-- 产品卡（原站 w-product-box：#f6f6f6 圆角14px，图54×54 + 名称 + 虚线 + 价格行） -->
        <div class="po-card">
          <div class="po-row">
            <img class="po-img" :src="product.main_image" :alt="product.name" />
            <div class="po-name">{{ product.name }}</div>
          </div>
          <div class="po-divider"></div>
          <div class="po-price-row">
            <span class="po-price-label">价格</span>
            <span class="po-price-val">￥{{ totalPrice }}</span>
          </div>
        </div>

        <!-- 付款方式（原站 PayType：F 圆标 28px + 钱包名 + 右侧黄勾选中） -->
        <div class="po-card">
          <div class="po-pay-title">付款方式</div>
          <div
            v-for="(ch, idx) in payChannels"
            :key="ch.key"
            class="pay-row"
            :class="{ selected: payType === ch.pay_type && payWay === ch.pay_way }"
            @click="changePayType(ch)"
          >
            <div class="pr-left">
              <div class="pr-tag">{{ ch.letter }}</div>
              <div class="pr-name">{{ ch.walletName }}</div>
            </div>
            <svg
              v-if="payType === ch.pay_type && payWay === ch.pay_way"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="#FBC82B"
            >
              <path
                d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.2 14.5l-4-4 1.4-1.4 2.6 2.6 6-6 1.4 1.4-7.4 7.4z"
              />
            </svg>
            <svg
              v-else
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="#c8c9cc"
              stroke-width="1.6"
            >
              <circle cx="12" cy="12" r="9" />
            </svg>
          </div>
        </div>

        <!-- 立即支付（原站 w-button 610rpx，未选付款方式时禁用灰态） -->
        <div class="pop-action">
          <button
            class="pop-btn"
            :class="{ disabled: !payType }"
            :disabled="!payType || submitting"
            @click="onPay"
          >
            立即支付 ￥{{ totalPrice }}
          </button>
        </div>
      </div>
    </div>

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getMarketDetail, createMarketOrder } from '@/api'
import backWhite from '@/assets/images/common/back_white.png'
import copyDark from '@/assets/images/market/copy_dark.png'
import loginIcon from '@/assets/images/product/login_icon.png'
import shenlongLogo from '@/assets/images/my/logo.png'
import copyrightImg from '@/assets/images/market/copyright.png'

const route = useRoute()
const router = useRouter()

const info = ref({})
const showPop = ref(false)
const payType = ref(null)
const payWay = ref(null)
const submitting = ref(false)
const toast = ref('')
let toastTimer = null
let orderBaseInfo = null

function showToast(text) {
  toast.value = text
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2000)
}

const product = computed(() => {
  const d = info.value
  const p = d.product || {}
  // 原站 computed.product：is_img_diff=1 时用 info.name/img 覆盖
  if (d.product && Number(p.is_img_diff) === 1) {
    return { ...p, name: d.name, main_image: d.img, price: d.price, goods_type: d.goods_type }
  }
  return { ...p, price: d.price, goods_type: d.goods_type }
})

const shortName = computed(() => {
  const n = product.value.name || ''
  return n.length > 8 ? n.slice(0, 8) + '...' : n
})

/** 上链信息行（原站 w-product-info-list：所属专辑/合约地址/认证标识，空值行隐藏） */
const infoRows = computed(() => {
  const d = info.value
  const uc = d.user_collection || {}
  const rows = [
    { key: 'series_name', label: '所属专辑', value: d.series_name },
    { key: 'user_hash', label: '合约地址', value: uc.user_hash_text },
    { key: 'rz_code', label: '认证标识', value: uc.rz_code },
  ]
  return rows.filter((r) => r.label && r.value)
})

const payChannels = computed(() => {
  const types = info.value.income_type || []
  // 原站 formatPayName：huifu→huifu-m；快捷下单页实测展示「钱包F」
  // 原站 formatPayName：huifu→huifu-m；快捷下单页实测展示「钱包F」（圆标 F）
  return types.map((t) => ({
    key: t,
    pay_type: 4,
    pay_way: t,
    letter: t === 'huifu' ? 'F' : t.slice(0, 1).toUpperCase(),
    walletName: t === 'huifu' ? '钱包F' : t,
  }))
})

const totalPrice = computed(() => Number(product.value.price || 0).toFixed(2))

/** 复制合约地址（原站 copy → $tools.copyText(info.user_collection.user_hash)） */
function onCopyHash() {
  const hash = info.value.user_collection?.user_hash || ''
  navigator.clipboard?.writeText(hash).catch(() => {})
  showToast('复制成功')
}

/** 立即购买/抢购（原站 submitOrder：orderBaseInfo 组装 + localStorage confirmOrder + 打开弹窗） */
function submitOrder(type) {
  const d = info.value
  orderBaseInfo = {
    product: d.product,
    income_type: d.income_type,
    market_goods_id: d.id,
    count: 1,
    order_type: 2,
    maxCount: 1,
    type,
  }
  localStorage.setItem(
    'confirmOrder',
    JSON.stringify({
      product: d.product,
      income_type: d.income_type,
      market_goods_id: d.id,
      count: 1,
      order_type: 2,
      maxCount: 1,
    }),
  )
  payType.value = null
  payWay.value = null
  showPop.value = true
}

function changePayType(ch) {
  payType.value = ch.pay_type
  payWay.value = ch.pay_way
}

/** 立即支付（原站 postCreateMarketOrder：{market_goods_id, pay_type, pay_way}；type=2 走 Rush 接口） */
async function onPay() {
  if (submitting.value) return
  submitting.value = true
  try {
    const res = await createMarketOrder(
      { market_goods_id: orderBaseInfo.market_goods_id, pay_type: payType.value, pay_way: payWay.value },
      orderBaseInfo.type === 2,
    )
    if (res.code === 1) {
      showPop.value = false
      showToast('下单成功')
      setTimeout(() => {
        // 原站支付后进支付流程；此处 Mock 后跳订单列表（type=2 寄售订单）
        router.push('/pages/order/list')
      }, 1200)
    } else {
      showToast(res.msg || '下单失败')
    }
  } finally {
    submitting.value = false
  }
}

/* 滚动渐显导航标题（原站 mixin：scrollTop/200 透明度，>=120 显示藏品名） */
function onScroll() {
  const top = window.scrollY || document.documentElement.scrollTop
  const el = document.querySelector('.nav-back')
  if (el) el.style.opacity = String(top >= 200 ? 1 : Math.max(0, top / 200))
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  loadDetail()
})

// 原站每次导航都是新页面；hash 路由复用实例时监听 query 变化重新加载
watch(() => route.query.id, () => loadDetail())

async function loadDetail() {
  showPop.value = false
  const id = route.query.id
  const res = await getMarketDetail(id)
  if (res.code !== 1) {
    // 原站实测：code=0 msg="已售出" → toast 1.5s 后返回上一页
    showToast(res.msg || '已售出')
    setTimeout(() => router.back(), 1500)
    return
  }
  const d = res.data
  info.value = { ...d, product: { ...(d.product || {}), goods_type: d.goods_type, price: d.price } }
}

onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.md-page {
  min-height: 100vh;
  background: var(--t-bg-f4f6fa);
  padding-bottom: 84px;
}

/* 顶部返回（原站 navType=market：67rpx=33.5px 黑圆 + 白箭头） */
.nav-back {
  position: fixed;
  top: 10px;
  left: 13px;
  z-index: 20;
  width: 34px;
  height: 34px;
  background: #101010;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.back-ic {
  width: 7px;
  height: 13px;
}

/* ===== 展厅（与商品详情页同款：黑底 + border1/border2 相框 + swing） ===== */
.show-room {
  background: url('@/assets/images/product/market_bg.png') no-repeat top center,
    #000;
  background-size: 100% 721px;
  padding: 94px 0 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  perspective: 1000px;
}

.frame {
  position: relative;
  width: 279px;
  height: 506px;
  padding: 13px;
  box-sizing: border-box;
  background: url('@/assets/images/product/border1.png') no-repeat center / 100% 100%;
  z-index: 2;
  transform-style: preserve-3d;
  animation: swing 6s ease-in-out infinite;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2), 0 0 30px rgba(255, 255, 255, 0.1);
}

@keyframes swing {
  0%,
  100% {
    transform: rotateY(-10deg);
  }
  50% {
    transform: rotateY(10deg);
  }
}

.frame-inner {
  position: absolute;
  left: 13px;
  top: 13px;
  width: 253px;
  height: 480px;
  padding: 7px;
  box-sizing: border-box;
  background: url('@/assets/images/product/border2.png') no-repeat center / 100% 100%;
}

.frame-img {
  position: absolute;
  left: 20px;
  top: 20px;
  width: 239px;
  height: 466px;
  object-fit: cover;
}

.pedestal {
  width: 100%;
  height: 90px;
  margin-top: 50px;
  background: url('@/assets/images/product/taizi.png') no-repeat center / 100% 100%;
}

.gd-name {
  margin-top: 6px;
  font-size: 21px;
  font-weight: 500;
  color: var(--t-fg-fff);
}

.limit-line {
  margin-top: 12px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.limit-tag {
  background: #fcc82b;
  color: #1e1c1c;
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 3px;
  font-weight: 600;
}

.limit-num {
  color: var(--t-fg-fff);
  font-size: 10px;
  font-weight: 700;
}

/* ===== 上链信息（原站 fc58：#1a1a1a 黑卡 + 渐变描边） ===== */
.chain-box {
  width: calc(100% - 32px);
  margin-top: 32px;
  padding: 6px 0;
  background: #1a1a1a;
  border-radius: 13px;
  border: 1px solid;
  border-image: linear-gradient(0deg, rgba(55, 55, 55, 0.3), rgba(255, 255, 255, 0.3)) 1 1;
}

.chain-row {
  height: 38px;
  padding: 0 8px;
  display: flex;
  align-items: center;
}

.chain-label {
  font-size: 12.5px;
  color: #a7a7a7;
}

.chain-value {
  flex: 1;
  text-align: right;
  font-size: 12.5px;
  color: var(--t-fg-fff);
}

.chain-copy {
  width: 18px;
  height: 18px;
  margin-left: 4px;
  flex-shrink: 0;
}

/* ===== 内容区 ===== */
.md-body {
  padding: 0 16px;
}

.b-card {
  background: var(--t-bg-fff);
  border-radius: 16px;
  padding: 13px 16px;
}

.br-top0 {
  border-radius: 0 0 16px 16px;
}

.mt-8 {
  margin-top: 4px;
}

.mt-10 {
  margin-top: 5px;
}

.bc-head {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.bc-icon {
  width: 22px;
  height: 21px;
  object-fit: contain;
  margin-top: 4px;
}

.bc-cn {
  font-size: 16.5px;
  color: var(--t-fg-1e1e1e);
  font-weight: 500;
}

.bc-en {
  font-size: 9px;
  color: #b5b5b5;
  letter-spacing: 1px;
  margin-left: 11px;
  margin-top: 2px;
}

.bc-val {
  margin-top: 6px;
  display: flex;
  align-items: center;
}

.bc-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
}

.bc-name {
  margin-left: 8px;
  font-size: 14px;
  color: var(--t-fg-303030);
}

.notice-text {
  margin-top: 6px;
  font-size: 14px;
  line-height: 1.6;
  color: var(--t-fg-303030);
}

.copyright-box {
  padding: 8px 0 16px;
  display: flex;
  justify-content: center;
}

.copyright-img {
  width: 200px;
  object-fit: contain;
}

/* ===== 底部操作栏（原站 .market-action） ===== */
.market-action {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 10;
  background: var(--t-bg-fff);
  padding: 10px 15px;
  padding-bottom: calc(10px + env(safe-area-inset-bottom));
}

.ma-container {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ma-price {
  color: var(--t-fg-1e1e1e);
  font-weight: 700;
}

.ma-symbol {
  font-size: 12px;
}

.ma-num {
  font-size: 22px;
}

.ma-btn {
  width: 240px;
  height: 50px;
  border: none;
  border-radius: 25px;
  background: #fbc82b;
  color: var(--t-fg-fff);
  font-size: 16px;
  font-weight: 600;
}

.ma-btn-disabled {
  width: 100%;
  background: #e5e5e5;
  color: var(--t-fg-fff);
}

.flex-1 {
  flex: 1;
}

/* ===== 确认下单弹窗（原站 u-popup bottom + .submit-order） ===== */
.pop-mask {
  position: fixed;
  inset: 0;
  z-index: 30;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
}

.pop-body {
  width: 100%;
  background: var(--t-bg-fff);
  border-radius: 16px 16px 0 0;
  padding: 12px;
}

.pop-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--t-fg-333);
}

.pop-sub {
  font-size: 12px;
  color: var(--t-fg-666);
  margin: 2px 0 8px;
}

.po-card {
  background: var(--t-bg-f6f6f6);
  border-radius: 14px;
  padding: 12px;
  margin-bottom: 8px;
}

.po-row {
  display: flex;
  align-items: center;
}

.po-img {
  width: 54px;
  height: 54px;
  border-radius: 8px;
  object-fit: cover;
  flex-shrink: 0;
}

.po-name {
  flex: 1;
  margin-left: 8px;
  font-size: 14px;
  color: var(--t-fg-1e1e1e);
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

.po-divider {
  width: 100%;
  border-top: 1px dashed rgba(0, 0, 0, 0.1);
  margin: 10px 0 7px;
}

.po-price-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 700;
}

.po-price-label {
  font-size: 12px;
  color: var(--t-fg-999);
}

.po-price-val {
  font-size: 14px;
  color: var(--t-fg-333);
}

.po-pay-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--t-fg-333);
}

.pay-row {
  margin-top: 8px;
  padding: 7px 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.pr-left {
  display: flex;
  align-items: center;
}

.pr-tag {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #e7e7e7;
  color: var(--t-fg-666);
  font-size: 13px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-right: 8px;
}

.pr-name {
  font-size: 12px;
  color: var(--t-fg-1e1e1e);
}

.pop-action {
  margin-top: 12px;
  display: flex;
  justify-content: center;
}

.pop-btn {
  width: 305px;
  height: 50px;
  border: none;
  border-radius: 25px;
  background: #fbc82b;
  color: var(--t-fg-fff);
  font-size: 16px;
  font-weight: 600;
}

.pop-btn.disabled {
  background: #e5e5e5;
}

.toast {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 50;
  background: rgba(0, 0, 0, 0.75);
  color: var(--t-fg-fff);
  font-size: 14px;
  padding: 10px 18px;
  border-radius: 8px;
  max-width: 70vw;
}
</style>
