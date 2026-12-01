<template>
  <div class="cf-page">
    <div class="cf-nav">
      <div class="cf-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/common/back_black.png" alt="返回" />
      </div>
    </div>
    <div class="cf-logo">
      <img src="@/assets/images/cert/icon_success.png" alt="认证成功" />
    </div>
    <div class="cf-safe">安全保障中</div>
    <div class="cf-title">您已实名认证</div>
    <div class="cf-card">
      <div class="cf-name">王*绵</div>
      <div class="cf-id">520******838</div>
      <div class="cf-time">认证时间：2026年11月15日</div>
    </div>
    <div class="cf-backbtn" @click="goBack">返回</div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() { router.back() }
</script>

<style scoped>
/* 原站实测：logo x=123 y=68 145x145；安全保障 y=224 12px #9a9a9a；标题 y=268 20px 600；卡片 x=12 y=317 366x120 白底圆角8；姓名 y=344 16px；证件 y=380；时间 y=420 12px灰；返回按钮 x=16 y=484 358x49 #f6f6f6 圆角8 */
.cf-page { min-height: 100vh; background: var(--t-bg-fff); }
.cf-nav { height: 44px; }
.cf-back { position: absolute; left: 13px; top: 15px; width: 8px; height: 14px; display: flex; align-items: center; }
.cf-back img { width: 8px; height: 14px; object-fit: contain; }
.cf-logo { display: flex; justify-content: center; margin-top: 24px; }
.cf-logo img { width: 145px; height: 145px; object-fit: contain; }
.cf-safe { margin-top: 11px; text-align: center; font-size: 12px; color: var(--t-fg-9a9a9a); }
.cf-title { margin-top: 18px; text-align: center; font-size: 20px; font-weight: 600; color: var(--t-fg-111); }
.cf-card { margin: 26px 12px 0; height: 120px; background: var(--t-bg-fff); border: 1px solid #ededed; border-radius: 8px; text-align: center; }
.cf-name { padding-top: 24px; font-size: 16px; font-weight: 500; color: var(--t-fg-111); }
.cf-id { margin-top: 10px; font-size: 16px; font-weight: 500; color: var(--t-fg-111); }
.cf-time { margin-top: 10px; font-size: 12px; color: var(--t-fg-9a9a9a); }
.cf-backbtn { margin: 47px 16px 0; height: 49px; line-height: 49px; text-align: center; font-size: 16px; color: var(--t-fg-111); background: var(--t-bg-f6f6f6); border-radius: 8px; }
</style>
