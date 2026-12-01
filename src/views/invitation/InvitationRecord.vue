<template>
  <div class="ir-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <svg class="dark-invert" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#000" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
      </div>
      <div class="nav-title">邀请记录</div>
    </div>

    <!-- 原站实测：数字 0 x=24 y=94 41px 粗体；总人数 x=24 y=142 12px -->
    <div class="ir-count">
      <div class="ir-num">0</div>
      <div class="ir-label">总人数</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() { router.back() }
</script>

<style scoped>
/* 原站实测：导航栏白底，其下浅橙渐变建筑线稿背景 wallback.png */
.ir-page { position: relative; min-height: 100vh; background: var(--t-bg-fff); }
.ir-page::before { content: ''; position: absolute; left: 0; right: 0; top: 48px; height: 680px; background: url('@/assets/images/invite/wallback.png') top center / 100% auto no-repeat; z-index: 0; }
.nav-bar { position: relative; z-index: 1; height: 48px; display: flex; align-items: center; justify-content: center; background: var(--t-bg-fff); }
.nav-back { position: absolute; left: 5px; top: 0; height: 48px; width: 40px; display: flex; align-items: center; }
.nav-title { font-size: 16px; font-weight: 700; color: var(--t-fg-000); }
.ir-count { position: relative; z-index: 1; padding: 40px 0 0 24px; }
.ir-num { font-size: 41px; font-weight: 700; color: var(--t-fg-4a4a4a); line-height: 1.1; }
.ir-label { font-size: 12px; color: var(--t-fg-999); margin-top: 8px; }
</style>
