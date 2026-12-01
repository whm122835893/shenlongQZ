<template>
  <div class="sr-page">
    <div class="sr-nav">
      <div class="sr-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/common/back_black.png" alt="返回" />
      </div>
      <div class="sr-title">兑换记录</div>
    </div>
    <div class="sr-empty">
      <img class="u-empty-light" src="@/assets/images/market/empty_box.png" alt="" />
        <img class="u-empty-dark" src="@/assets/images/home/search-empty.png" alt="" />
      <div class="u-empty-text">暂无数据</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() { router.back() }
</script>

<style scoped>
/* 原站实测：标题 y=15 17px 700；空态箱 x=125 y=268 140x140，暂无数据 y=411 13px#999 */
.sr-page { min-height: 100vh; background: var(--t-bg-fff); }
.sr-nav { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.sr-back { position: absolute; left: 13px; top: 15px; width: 8px; height: 14px; display: flex; align-items: center; }
.sr-back img { width: 8px; height: 14px; object-fit: contain; }
.sr-title { font-size: 17px; font-weight: 700; color: var(--t-fg-000); }
.sr-empty { display: flex; flex-direction: column; align-items: center; padding-top: 115px; }
.sr-empty img { width: 140px; height: 140px; object-fit: contain; }
.sr-empty div { margin-top: 4px; font-size: 13px; color: var(--t-fg-999); }
</style>
