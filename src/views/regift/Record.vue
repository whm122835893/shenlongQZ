<template>
  <div class="rr-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
    </div>

    <!-- 原站实测：记录卡片 x=12 y=12 w=366 圆角，浅灰底；ⓘ图标 x=57 y=51；绿勾 x=118 y=75 -->
    <div class="rr-card">
      <div class="rr-card-top">
        <div class="rr-info-icon">ⓘ</div>
        <div class="rr-card-main">
          <div class="rr-name">古代中国与外国交通贸易</div>
          <div class="rr-code">PBCE/2000000000000000</div>
          <div class="rr-status"><img class="rr-check-img" src="@/assets/images/regift/rjs.png" alt="" />待接收</div>
        </div>
      </div>
      <div class="rr-lines">
        <div class="rr-line"><span class="rr-k">赠送者</span><span class="rr-v">数藏爱好者</span></div>
        <div class="rr-line"><span class="rr-k">转赠时间</span><span class="rr-v">2018-12-12 09:09</span></div>
        <div class="rr-line"><span class="rr-k">退回时间：</span><span class="rr-v">1812061059386431</span></div>
        <div class="rr-line"><span class="rr-k">记录单号：</span><span class="rr-v">5871545254154715741</span></div>
      </div>
    </div>

    <div class="rr-empty">
      <img class="u-empty-light" src="@/assets/images/market/empty_box.png" alt="" />
        <img class="u-empty-dark" src="@/assets/images/home/search-empty.png" alt="" />
      <div class="rr-empty-text u-empty-text">目前没有任何数据</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import emptyImg from '@/assets/images/consign/search_empty.png'
const router = useRouter()
function goBack() { router.back() }
</script>

<style scoped>
.rr-page { min-height: 100vh; background: var(--t-bg-fff); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.nav-back { position: absolute; left: 13px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 8px; height: 14px; object-fit: contain; }
.nav-title { font-size: 17px; font-weight: 700; color: var(--t-fg-000); }
/* 原站实测：卡片 x=12 y=12 w=366，浅灰底 #f5f6fa 圆角 */
.rr-card { margin: 0 12px; background: var(--t-bg-f7f8fa); border-radius: 12px; padding: 16px; }
.rr-card-top { display: flex; align-items: flex-start; }
.rr-info-icon { width: 40px; text-align: center; font-size: 16px; color: var(--t-fg-606266); line-height: 48px; }
.rr-card-main { flex: 1; }
.rr-name { font-size: 15px; font-weight: 500; color: var(--t-fg-555); line-height: 1.3; }
.rr-code { display: inline-block; font-size: 10px; color: var(--t-fg-4a4a4a); background: #eef0f5; border-radius: 26px; padding: 2px 8px; margin-top: 3px; }
.rr-status { font-size: 14px; color: var(--t-fg-555); margin-top: 8px; display: flex; align-items: center; }
.rr-check-img { width: 16px; height: 16px; object-fit: contain; margin-right: 5px; }
.rr-lines { margin-top: 18px; border-top: 1px solid var(--t-bd-eef0f3); padding-top: 12px; }
.rr-line { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
.rr-k { font-size: 14px; color: var(--t-fg-999); }
.rr-v { font-size: 14px; color: var(--t-fg-555); }
.rr-empty { display: flex; flex-direction: column; align-items: center; padding-top: 40px; }
.rr-empty-img { width: 140px; height: 140px; object-fit: contain; }
.rr-empty-text { font-size: 13px; color: var(--t-fg-999); margin-top: 4px; }
</style>
