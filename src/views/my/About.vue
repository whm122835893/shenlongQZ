<template>
  <div class="about-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">关于我们</div>
    </div>

    <div class="about-logo">
      <img :src="logo" alt="彪子文创" />
    </div>
    <div class="about-text">关于我们：</div>
    <div class="about-links">
      <span @click="noop">《用户服务协议》</span>
      <span @click="noop">《隐私政策》</span>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import logo from '@/assets/images/my/logo.png'
const router = useRouter()
function goBack() { router.back() }
function noop() {}
</script>

<style scoped>
.about-page { min-height: 100vh; background: var(--t-bg-fff); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 16px; font-weight: 600; color: var(--t-fg-111); }
.about-logo { display: flex; justify-content: center; padding: 52px 0 40px; }
.about-logo img { width: 160px; height: 160px; border-radius: 16px; object-fit: cover; }
.about-text { font-size: 15px; color: var(--t-fg-111); padding: 0 32px; }
.about-links { display: flex; justify-content: center; gap: 16px; margin-top: 160px; }
.about-links span { font-size: 14px; color: var(--t-fg-999); }
</style>
