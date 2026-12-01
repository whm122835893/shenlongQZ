<template>
  <div class="mr-page">
    <div class="mr-nav">
      <div class="mr-back" @click="goBack">
        <img src="@/assets/images/common/back_white.png" alt="返回" />
      </div>
      <div class="mr-title">大师动态</div>
    </div>
    <!-- 原站实测：接口 data:[]，主体为深褐色空页（#302920），如实还原 -->
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() { router.back() }
</script>

<style scoped>
/* 原站实测：深褐底 #302920；标题 y=15 17px 700 白色；主体全空 */
.mr-page { min-height: 100vh; background: #302920; }
.mr-nav { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.mr-back { position: absolute; left: 13px; top: 15px; width: 8px; height: 14px; display: flex; align-items: center; }
.mr-back img { width: 8px; height: 14px; object-fit: contain; }
.mr-title { font-size: 17px; font-weight: 700; color: var(--t-fg-fff); }
</style>
