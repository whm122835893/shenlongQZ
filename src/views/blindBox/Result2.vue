<template>
  <div class="br-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">盲盒结果</div>
    </div>
    <div class="br-code">藏品编号：<span class="br-code-val">#</span></div>
    <div class="br-bottom">
      <div class="br-btn br-btn-gray" @click="goCollection">我的数字藏品</div>
      <div class="br-btn br-btn-yellow" @click="goBuy">继续购买</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() { router.back() }
function goCollection() { router.push('/pages/myCollection/myCollection') }
function goBuy() { router.push('/pages/market/market') }
</script>

<style scoped>
.br-page { min-height: 100vh; background: var(--t-bg-fff); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 17px; font-weight: 700; color: var(--t-fg-000); }
.br-code { font-size: 12px; font-weight: 500; color: var(--t-fg-999); text-align: center; margin-top: 46px; }
.br-code-val { color: var(--t-fg-999); }
.br-bottom { position: fixed; left: 0; right: 0; bottom: 0; padding: 10px 19px 24px; background: var(--t-bg-fff); display: flex; gap: 20px; }
.br-btn { height: 47px; flex: 1; font-size: 15px; font-weight: 600; color: var(--t-fg-000); display: flex; align-items: center; justify-content: center; }
.br-btn-gray { background: var(--t-bg-f1f0f0); border-radius: 26px; }
.br-btn-yellow { background: #fbc72b; border-radius: 10px; }
</style>
