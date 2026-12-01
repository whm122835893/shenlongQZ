<template>
  <div class="cs-page">
    <div class="cs-nav">
      <div class="cs-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/common/back_black.png" alt="返回" />
      </div>
      <div class="cs-title">认证结果</div>
    </div>
    <div class="cs-fail">实名认证失败</div>
    <div class="cs-hint">该身份信息认证失败，请重试</div>
    <div class="cs-btn" @click="retry">重新认证</div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() { router.back() }
function retry() { router.push('/pages/certification/certification') }
</script>

<style scoped>
/* 原站实测：导航栏标题16px 700；失败标题 y=140 24px；提示 y=172 14px #7a7a7a；重新认证按钮 x=105 y=488 180x47 黄底圆角10 */
.cs-page { min-height: 100vh; background: var(--t-bg-fff); }
.cs-nav { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.cs-back { position: absolute; left: 13px; top: 15px; width: 8px; height: 14px; display: flex; align-items: center; }
.cs-back img { width: 8px; height: 14px; object-fit: contain; }
.cs-title { font-size: 16px; font-weight: 700; color: var(--t-fg-000); }
.cs-fail { margin-top: 96px; text-align: center; font-size: 24px; color: var(--t-fg-333); }
.cs-hint { margin-top: 12px; text-align: center; font-size: 14px; color: var(--t-fg-7a7a7a); }
.cs-btn { position: fixed; left: 50%; bottom: 300px; transform: translateX(-50%); width: 180px; height: 47px; line-height: 47px; text-align: center; font-size: 15px; font-weight: 600; color: var(--t-fg-000); background: #fbc72b; border-radius: 10px; }
</style>
