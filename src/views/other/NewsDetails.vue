<template>
  <div class="nd-page">
    <div class="nd-nav">
      <div class="nd-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/common/back_black.png" alt="返回" />
      </div>
      <div class="nd-title">潮玩有话说</div>
    </div>
    <!-- 原站实测：详情接口 data:null，主体完全空白，仅有标题栏，如实还原 -->
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() { router.back() }
</script>

<style scoped>
/* 原站实测：标题 y=15 17px 700 居中；主体空白白底 */
.nd-page { min-height: 100vh; background: var(--t-bg-fff); }
.nd-nav { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.nd-back { position: absolute; left: 13px; top: 15px; width: 8px; height: 14px; display: flex; align-items: center; }
.nd-back img { width: 8px; height: 14px; object-fit: contain; }
.nd-title { font-size: 17px; font-weight: 700; color: var(--t-fg-000); }
</style>
