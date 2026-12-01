<template>
  <div class="os-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">确认订单</div>
    </div>

    <div class="os-content">
      <div class="os-top-gap"></div>
      <div class="os-info-card">
        <div class="os-row">
          <span class="os-label">区块链地址:</span>
          <span class="os-addr">0x29c****7447</span>
          <svg class="os-copy" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#999" stroke-width="2"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>
        </div>
        <div class="os-row">
          <span class="os-label">订单金额:</span>
          <span class="os-amount">￥NaN</span>
        </div>
      </div>

      <div class="os-wallet">
        <div class="os-wallet-avatar">A</div>
        <div class="os-wallet-name">钱包A</div>
        <div class="os-wallet-tip">未支持该支付通道收款</div>
      </div>
    </div>

    <div class="os-bottom">
      <div class="os-price"><span class="os-yen">￥</span><span class="os-num">NaN</span></div>
      <div class="os-pay-btn" @click="pay">立即支付</div>
    </div>
    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const toast = ref('')
function goBack() { router.back() }
function pay() {
  toast.value = '未支持该支付通道收款'
  setTimeout(() => (toast.value = ''), 1500)
}
</script>

<style scoped>
.os-page { min-height: 100vh; background: var(--t-bg-fff); padding-bottom: 74px; }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 17px; font-weight: 700; color: var(--t-fg-000); }
.os-content { padding: 0 16px; }
.os-top-gap { height: 50px; }
/* 原站实测：信息卡浅灰底、圆角，两行 y≈112/150 */
.os-info-card { background: var(--t-bg-f7f7f7); border-radius: 10px; padding: 14px 16px; }
.os-row { display: flex; align-items: center; height: 30px; }
.os-label { font-size: 14px; color: var(--t-fg-999); }
.os-addr { font-size: 14px; color: var(--t-fg-000); margin-left: auto; }
.os-copy { margin-left: 8px; }
.os-amount { font-size: 16px; font-weight: 500; color: var(--t-fg-000); margin-left: auto; }
.os-wallet { display: flex; align-items: center; margin-top: 36px; }
.os-wallet-avatar { width: 30px; height: 30px; border-radius: 50%; background: #e8e8e8; color: var(--t-fg-666); font-size: 13px; font-weight: 600; display: flex; align-items: center; justify-content: center; }
.os-wallet-name { font-size: 12px; color: var(--t-fg-000); margin-left: 12px; }
.os-wallet-tip { font-size: 12px; color: var(--t-fg-4a4a4a); margin-left: auto; }
.os-bottom { position: fixed; left: 0; right: 0; bottom: 0; height: 74px; background: var(--t-bg-f7f7f7); display: flex; align-items: center; padding: 0 12px; gap: 12px; }
.os-price { display: flex; align-items: baseline; flex-shrink: 0; }
.os-yen { font-size: 12px; font-weight: 500; color: var(--t-fg-000); }
.os-num { font-size: 20px; font-weight: 500; color: var(--t-fg-000); }
.os-pay-btn { flex: 1; height: 47px; background: #fbc72b; color: var(--t-fg-000); font-size: 15px; font-weight: 600; border-radius: 10px; display: flex; align-items: center; justify-content: center; }
.toast { position: fixed; left: 50%; top: 50%; transform: translate(-50%, -50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); font-size: 14px; padding: 10px 20px; border-radius: 8px; z-index: 99; }
</style>
