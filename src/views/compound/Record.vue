<template>
  <div class="cr-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">活动记录</div>
    </div>
    <div class="cr-empty">
      <img class="u-empty-light" src="@/assets/images/market/empty_box.png" alt="" />
        <img class="u-empty-dark" src="@/assets/images/home/search-empty.png" alt="" />
      <div class="cr-empty-text u-empty-text">目前没有任何数据</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import emptyImg from '@/assets/images/home/search-empty.png'
const router = useRouter()
function goBack() { router.back() }
</script>

<style scoped>
.cr-page { min-height: 100vh; background: var(--t-bg-fff); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 17px; font-weight: 700; color: var(--t-fg-000); }
.cr-empty { display: flex; flex-direction: column; align-items: center; padding-top: 148px; }
.cr-empty-img { width: 140px; height: 140px; object-fit: contain; }
.cr-empty-text { font-size: 13px; color: var(--t-fg-999); margin-top: 4px; }
</style>
