<template>
  <div class="w-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">我的钱包</div>
    </div>

    <div class="w-card">
      <div class="w-open-tag">已开通</div>
      <div class="w-name">钱包A(汇付天下)</div>
      <div class="w-sub">(安全便捷,交易更高效)</div>
      <div class="w-enter" @click="enter">进入钱包<svg viewBox="0 0 24 24" width="9" height="9" fill="none" stroke="#333" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg></div>
    </div>

    <div class="w-foot">所有资金均为第三方持牌支付机构进行支付与清算</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const toast = ref('')
function goBack() { router.back() }
function enter() { /* 原站跳转汇付钱包，H5 内无后续页面 */ }
</script>

<style scoped>
.w-page { min-height: 100vh; background: var(--t-bg-fff); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 17px; font-weight: 700; color: var(--t-fg-000); }
/* 原站实测：卡片 x=13 y≈92 364×120、浅灰渐变圆角；标题 x=32 y=119 20px */
.w-card { position: relative; margin: 48px 13px 0; height: 120px; border-radius: 12px; background: linear-gradient(135deg, #f0f1f3, #e8e9ec); padding: 20px 19px; }
.w-open-tag { position: absolute; top: 8px; right: 8px; font-size: 12px; color: var(--t-fg-999); background: rgba(255,255,255,.6); padding: 2px 8px; border-radius: 8px; }
.w-name { font-size: 20px; color: var(--t-fg-000); font-weight: 400; }
.w-sub { font-size: 14px; color: var(--t-fg-000); margin-top: 22px; }
.w-enter { position: absolute; right: 8px; top: 50%; transform: translateY(-50%); display: flex; align-items: center; gap: 2px; background: var(--t-bg-fff); border-radius: 20px; padding: 8px 12px; font-size: 14px; color: var(--t-fg-333); box-shadow: 0 2px 8px rgba(0,0,0,.06); }
.w-foot { text-align: center; font-size: 12px; color: var(--t-fg-999); margin-top: 32px; }
</style>
