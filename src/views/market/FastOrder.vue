<template>
  <div class="fo-page">
    <!-- 导航栏（原站 u-navbar：白底 44 高，返回黑色箭头 + 居中标题「快捷下单」） -->
    <div class="fo-navbar">
      <div class="nav-left" @click="router.back()">
        <img class="back-ic dark-invert" :src="backBlack" alt="返回" />
      </div>
      <div class="nav-title">快捷下单</div>
    </div>

    <div class="fo-body">
      <!-- 藏品卡片（原站 .buy-card--product：图 72×72 圆角 6，名称 14px 粗 + 流通/发行 12px 灰） -->
      <div class="fo-card">
        <div class="fp-row">
          <img class="fp-img" :src="detail.main_image" :alt="detail.name" />
          <div class="fp-info">
            <div class="fp-name">{{ detail.name }}</div>
            <div class="fp-code">流通量{{ detail.flux }}/发行量{{ detail.total_num }}</div>
          </div>
        </div>
      </div>

      <!-- 支付方式（原站：F 圆标 29×29 + 钱包F + 说明，右侧黄色选中圆勾） -->
      <div class="fo-card">
        <div class="fc-title">支付方式</div>
        <div class="pay-row">
          <div class="pr-left">
            <div class="pr-tag">F</div>
            <div class="pr-info">
              <div class="pr-name">钱包F</div>
              <div class="pr-desc">(安全便捷,交易更高效)</div>
            </div>
          </div>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="#FDBE40"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.2 14.5l-4-4 1.4-1.4 2.6 2.6 6-6 1.4 1.4-7.4 7.4z"/></svg>
        </div>
      </div>

      <!-- 下单说明 -->
      <div class="fo-card">
        <div class="fc-title mb-12">下单说明</div>
        <div class="fo-notice"> 注：快捷下单（不含抢付功能，需点击商品详情点击"抢单中"即可使用抢单功能，付款后将按平台到款顺序排队发放！未成交则自动原路退回至付款账户！ </div>
      </div>
    </div>

    <!-- 底部警示条 + 确认按钮（原站 .buy-warning 粉底红字 / .buy-footer 白底黄按钮 49 高） -->
    <div class="fo-warning">※请不要频繁锁单，否则会触发阶梯禁购规则</div>
    <div class="fo-footer">
      <div class="fo-confirm" @click="onConfirm">确认</div>
    </div>

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getMarketGoodsDetail, fastOrderNew } from '@/api'
import backBlack from '@/assets/images/common/back_black.png'

const route = useRoute()
const router = useRouter()
const detail = ref({})
const toast = ref('')
const submitting = ref(false)
let toastTimer = null

function showToast(text) {
  toast.value = text
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2000)
}

onMounted(async () => {
  const id = route.query.id
  const type = route.query.goodsType || '2'
  const res = await getMarketGoodsDetail(id, type)
  const d = res.data
  if (Array.isArray(d) && d.length === 0) {
    showToast('该藏品不存在')
    return
  }
  detail.value = d
})

/** 确认下单（原站走 checkCaptcha → /api/order/pay/fastOrderNew，此处直接 Mock 成功） */
async function onConfirm() {
  if (submitting.value) return
  submitting.value = true
  try {
    const res = await fastOrderNew({
      goods_id: route.query.id,
      goods_type: route.query.goodsType || '2',
    })
    showToast(res.msg || '下单成功')
    setTimeout(() => router.back(), 1500)
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.fo-page {
  min-height: 100vh;
  background: var(--t-bg-fff);
  display: flex;
  flex-direction: column;
}

/* 导航栏 */
.fo-navbar {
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

/* 内容区（原站 .buy-body：pt 8 pb 12，plr 16；卡片 #f6f6f6 圆角 8，间距 10） */
.fo-body {
  padding: 8px 16px 12px;
}
.fo-card {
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
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  text-overflow: ellipsis;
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
.mb-12 {
  margin-bottom: 12px;
}

/* 支付方式行（原站 .buy-pay-row：pt 4 pb 10，min-height 45） */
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

/* 下单说明（原站 .buy-notice：11px 灰，行高 1.6） */
.fo-notice {
  font-size: 11px;
  line-height: 1.6;
  color: var(--t-fg-999);
}

/* 警示条（原站 .buy-warning：fixed bottom 62+safe，粉底 #fff0f0 红字 #e54545 11px） */
.fo-warning {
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

/* 底部确认（原站 .buy-footer：白底 fixed bottom，按钮黄底 49 高圆角 10 字号 16 粗） */
.fo-footer {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 10;
  min-height: 62px;
  padding-top: 8px;
  padding-bottom: calc(8px + env(safe-area-inset-bottom));
  background: var(--t-bg-fff);
  box-sizing: border-box;
  display: flex;
  align-items: center;
}
.fo-confirm {
  width: 100%;
  height: 49px;
  margin: 0 16px;
  background: #fbc82b;
  border-radius: 10px;
  color: var(--t-fg-000);
  font-size: 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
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
