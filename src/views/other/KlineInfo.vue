<template>
  <div class="ki-page">
    <div class="ki-nav">
      <div class="ki-back" @click="goBack">
        <img src="@/assets/images/common/back_white.png" alt="返回" />
      </div>
      <div class="ki-title">详情</div>
      <div class="ki-switch" @click="toBuy">切换购买</div>
    </div>
    <div class="ki-banner"><img src="@/assets/images/kline/banner.jpg" alt="" /></div>
    <div class="ki-info">
      <div class="ki-row1"><span class="ki-label">藏品名称</span><span class="ki-goods">比太</span></div>
      <div class="ki-row2"><span class="ki-price">112.34CNY</span><span class="ki-pct">-0.53%</span></div>
      <div class="ki-stats">
        <div class="ki-stat"><span>流通：</span><b>30000</b></div>
        <div class="ki-stat"><span>最近5min成交量：</span><b>30000</b></div>
        <div class="ki-stat"><span>24h最高：</span><b>30000</b></div>
        <div class="ki-stat"><span>最近1h成交量：</span><b>30000</b></div>
        <div class="ki-stat"><span>24h最低：</span><b>30000</b></div>
        <div class="ki-stat"><span>今日成交量：</span><b>30000</b></div>
      </div>
    </div>
    <div class="ki-tabs">
      <span v-for="(t, i) in tabs" :key="t" class="ki-tab" :class="{ on: i === 0 }">{{ t }}</span>
    </div>
    <div class="ki-bottom">
      <div class="ki-btn alert">开启行情提醒</div>
      <div class="ki-btn batch">批量买卖</div>
      <div class="ki-fav"><div class="ki-fav-ico">sc3</div><div>关注</div></div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const tabs = ['行情', '相关公告', '成交记录', '换手榜', '寄售']
function goBack() { router.back() }
function toBuy() { router.push('/pages/kline/buy?id=50') }
</script>

<style scoped>
/* 原站实测：深底#1a1a24；banner x=13 y=52 364x130 圆角11；藏品名称 y=196 16px白；价格 y=223 16px；统计标签 12px#7a7a7a 值白；tab y=335 15px；底部两按钮 y=794 149x39 圆角26（粉#e78dd2/金#eaab4b） */
.ki-page { min-height: 100vh; background: #1a1a24; padding-bottom: 60px; }
.ki-nav { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.ki-back { position: absolute; left: 13px; top: 15px; width: 8px; height: 14px; display: flex; align-items: center; }
.ki-back img { width: 8px; height: 14px; object-fit: contain; }
.ki-title { font-size: 17px; font-weight: 700; color: var(--t-fg-fff); }
.ki-switch { position: absolute; right: 12px; font-size: 12px; color: var(--t-fg-fff); }
.ki-banner { margin: 8px 13px 0; }
.ki-banner img { display: block; width: 100%; height: 130px; object-fit: cover; border-radius: 11px; }
.ki-info { padding: 14px 13px 0; }
.ki-row1 { display: flex; align-items: center; }
.ki-label { font-size: 16px; color: var(--t-fg-fff); }
.ki-goods { margin-left: 10px; font-size: 12px; color: var(--t-fg-7a7a7a); }
.ki-row2 { display: flex; align-items: center; margin-top: 8px; }
.ki-price { font-size: 16px; color: var(--t-fg-fff); }
.ki-pct { margin-left: 8px; font-size: 12px; color: var(--t-fg-999); }
.ki-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 0; margin-top: 12px; }
.ki-stat { font-size: 12px; color: var(--t-fg-7a7a7a); }
.ki-stat b { margin-left: 6px; font-weight: 400; color: var(--t-fg-fff); }
.ki-tabs { display: flex; gap: 28px; margin-top: 22px; padding: 0 13px; overflow: hidden; }
.ki-tab { font-size: 15px; color: #414141; white-space: nowrap; }
.ki-tab.on { color: var(--t-fg-fff); }
.ki-bottom { position: fixed; left: 0; right: 0; bottom: 0; height: 60px; background: #1a1a24; display: flex; align-items: center; padding: 0 16px; gap: 18px; }
.ki-btn { height: 39px; line-height: 39px; text-align: center; font-size: 15px; color: var(--t-fg-fff); border-radius: 26px; flex: 1; }
.ki-btn.alert { background: #e78dd2; }
.ki-btn.batch { background: #eaab4b; }
.ki-fav { text-align: center; font-size: 10px; color: var(--t-fg-fff); }
.ki-fav-ico { font-size: 24px; line-height: 1; }
[data-theme="dark"] .ki-tab { color: #909090; }
</style>
