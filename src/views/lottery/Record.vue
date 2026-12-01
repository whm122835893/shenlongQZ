<template>
  <div class="lrec-page">
    <!-- 原站实测：黑色圆形返回按钮 x=13 y=12 -->
    <div class="lrec-back" @click="goBack">
      <svg viewBox="0 0 24 24" width="10" height="18" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
    </div>
    <!-- 原站实测：粉→绿渐变卡片 y=63 w=366 h≈100 圆角 -->
    <div class="lrec-card">
      <div class="lrec-title">中奖记录</div>
      <div class="lrec-empty">暂无中奖记录</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() { router.back() }
</script>

<style scoped>
.lrec-page { position: relative; min-height: 100vh; background: var(--t-bg-fff); }
.lrec-back { position: fixed; left: 13px; top: 12px; width: 30px; height: 30px; border-radius: 50%; background: #1a1a1a; display: flex; align-items: center; justify-content: center; z-index: 2; }
.lrec-card { margin: 63px 12px 0; height: 102px; border-radius: 12px; background: linear-gradient(90deg, #fbeaf3 0%, #f7f6fb 50%, #e6f7ef 100%); display: flex; flex-direction: column; align-items: center; justify-content: center; }
.lrec-title { font-size: 16px; font-weight: 600; color: #3a6fe0; }
.lrec-empty { font-size: 12px; color: #b0b0b0; margin-top: 6px; }
</style>
