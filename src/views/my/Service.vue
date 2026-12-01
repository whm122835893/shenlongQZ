<template>
  <div class="service-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
    </div>

    <div class="service-welcome">欢迎加入彪子文创官方群!</div>
    <div class="service-tip">以下是的彪子文创官方客服</div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() { router.back() }
</script>

<style scoped>
.service-page { min-height: 100vh; background: var(--t-bg-fff); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.service-welcome { text-align: center; font-size: 16px; color: var(--t-fg-333); margin-top: 40px; }
.service-tip { text-align: center; font-size: 13px; color: #f5524b; margin-top: 320px; }
</style>
