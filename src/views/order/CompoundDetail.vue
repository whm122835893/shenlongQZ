<template>
  <div class="cd-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
    </div>

    <div class="cd-body">
      <div class="cd-title">合成成功</div>
      <div class="cd-card"><div class="cd-card-text">合成结果</div></div>
      <div class="cd-card"><div class="cd-card-text">材料详情</div></div>
      <div class="cd-card cd-card-info">
        <div class="cd-card-text">订单信息</div>
        <div class="cd-info-row"><span class="cd-info-label">合成单号</span><span class="cd-info-val">--</span><svg class="cd-copy" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#999" stroke-width="2"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg></div>
      </div>
    </div>

    <div class="cd-bottom">
      <div class="cd-btn" @click="goAssets">去查看我的数字资产</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() { router.back() }
function goAssets() { router.push('/pages/assets/assets') }
</script>

<style scoped>
.cd-page { min-height: 100vh; background: var(--t-bg-fff); padding-bottom: 80px; }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; }
.nav-back { position: absolute; left: 16px; top: 0; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
/* 原站实测：标题 x=16 y=147 fs=20 */
.cd-body { padding: 0 16px; }
.cd-title { font-size: 20px; color: var(--t-fg-111); margin-top: 80px; }
/* 原站实测：灰卡片 358 宽、圆角、y≈187/246/305 */
.cd-card { background: var(--t-bg-f7f7f7); border-radius: 8px; padding: 15px 12px; margin-top: 14px; }
.cd-card-text { font-size: 14px; color: var(--t-fg-111); }
.cd-card-info { padding-bottom: 12px; }
.cd-info-row { display: flex; align-items: center; margin-top: 12px; }
.cd-info-label { font-size: 13px; color: var(--t-fg-999); }
.cd-info-val { font-size: 13px; color: var(--t-fg-111); margin-left: auto; }
.cd-copy { margin-left: 6px; }
.cd-bottom { position: fixed; left: 0; right: 0; bottom: 0; padding: 10px 16px 24px; background: var(--t-bg-fff); }
.cd-btn { height: 47px; background: #fbc72b; color: var(--t-fg-fff); font-size: 15px; border-radius: 10px; display: flex; align-items: center; justify-content: center; }
</style>
