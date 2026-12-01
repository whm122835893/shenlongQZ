<template>
  <div class="kb-page">
    <div class="kb-nav">
      <div class="kb-back" @click="goBack">
        <img src="@/assets/images/common/back_white.png" alt="返回" />
      </div>
      <div class="kb-title">购买</div>
      <div class="kb-switch" @click="toInfo">切换行情</div>
    </div>
    <div class="kb-banner"><img src="@/assets/images/kline/banner.jpg" alt="" /></div>
    <div class="kb-info">
      <div class="kb-info-line">
        <span class="kb-goods">凤吹晚霞</span>
        <span class="kb-sub">神龙</span>
        <span class="kb-pct">-0.53%</span>
        <span class="kb-price">112.34CNY</span>
      </div>
    </div>
    <div class="kb-tabs">
      <span class="kb-tab on">流通</span>
      <span class="kb-tab">相关公告</span>
      <span class="kb-tab">成交额</span>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() { router.back() }
function toInfo() { router.push('/pages/kline/info?id=50') }
</script>

<style scoped>
/* 原站实测：深黑底#0d0d12；banner x=16 y=44 358x130 圆角11；名称 y=191 18px 600白；神龙 y=193 12px灰；-0.53% x=236 y=192 12px；价格 x=278 y=188 20px；tab y=224 15px 白/灰 */
.kb-page { min-height: 100vh; background: #0d0d12; padding-bottom: 40px; }
.kb-nav { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.kb-back { position: absolute; left: 13px; top: 15px; width: 8px; height: 14px; display: flex; align-items: center; }
.kb-back img { width: 8px; height: 14px; object-fit: contain; }
.kb-title { font-size: 17px; font-weight: 700; color: var(--t-fg-fff); }
.kb-switch { position: absolute; right: 12px; font-size: 12px; color: var(--t-fg-fff); }
.kb-banner { margin: 0 16px; }
.kb-banner img { display: block; width: 100%; height: 130px; object-fit: cover; border-radius: 11px; }
.kb-info { padding: 17px 16px 0; }
.kb-info-line { display: flex; align-items: baseline; }
.kb-goods { font-size: 18px; font-weight: 600; color: var(--t-fg-fff); }
.kb-sub { margin-left: 14px; font-size: 12px; color: var(--t-fg-7a7a7a); }
.kb-pct { margin-left: auto; font-size: 12px; color: var(--t-fg-999); }
.kb-price { margin-left: 8px; font-size: 20px; color: #ddd; }
.kb-tabs { display: flex; gap: 12px; padding: 8px 16px 0; }
.kb-tab { font-size: 15px; color: var(--t-fg-7a7a7a); }
.kb-tab.on { color: var(--t-fg-fff); }
</style>
