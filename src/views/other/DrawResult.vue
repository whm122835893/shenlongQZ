<template>
  <div class="dr-page">
    <div class="dr-nav">
      <div class="dr-back" @click="goBack">
        <svg class="dark-invert" viewBox="0 0 24 24" width="14" height="24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
      </div>
      <div class="dr-title">中签结果</div>
    </div>
    <!-- 原站实测：活动不存在时主体停留在"加载中..."状态（灰色），如实还原 -->
    <div class="dr-loading">
      <div class="dr-spinner"></div>
      <div class="dr-loading-txt">加载中...</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() { router.back() }
</script>

<style scoped>
/* 原站实测：背景 #f5f5f5；标题栏 16px 700；加载中 x=172 y=356 45x14 12px #c8c8c8 */
.dr-page { min-height: 100vh; background: var(--t-bg-f5f5f5); }
.dr-nav { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; background: var(--t-bg-fff); }
.dr-back { position: absolute; left: 5px; width: 27px; height: 44px; display: flex; align-items: center; }
.dr-title { font-size: 16px; font-weight: 700; color: var(--t-fg-000); }
.dr-loading { display: flex; flex-direction: column; align-items: center; padding-top: 290px; }
.dr-spinner { width: 18px; height: 18px; border: 2px solid var(--t-bd-e0e0e0); border-top-color: #c8c8c8; border-radius: 50%; animation: spin .8s linear infinite; }
.dr-loading-txt { margin-top: 8px; font-size: 12px; color: var(--t-fg-c8c8c8); }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
