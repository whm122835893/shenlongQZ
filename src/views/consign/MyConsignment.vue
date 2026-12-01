<template>
  <div class="mc-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">我的寄售</div>
    </div>

    <!-- 原站实测：空态图 x=125 y=148 140×140，文字 y=291 -->
    <div class="mc-empty">
      <img class="u-empty-light" src="@/assets/images/market/empty_box.png" alt="" />
        <img class="u-empty-dark" src="@/assets/images/home/search-empty.png" alt="" />
      <div class="mc-empty-text u-empty-text">目前没有任何数据</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { usePullRefresh } from '@/composables/usePullRefresh'
import emptyImg from '@/assets/images/consign/search_empty.png'
const router = useRouter()
function goBack() { router.back() }
// 下拉刷新（原站 mescroll：我的寄售可下拉重新加载）
usePullRefresh(async () => { await new Promise((r) => setTimeout(r, 500)) })
</script>

<style scoped>
.mc-page { min-height: 100vh; background: var(--t-bg-fff); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.nav-back { position: absolute; left: 13px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 8px; height: 14px; object-fit: contain; }
.nav-title { font-size: 17px; font-weight: 700; color: var(--t-fg-000); }
.mc-empty { display: flex; flex-direction: column; align-items: center; padding-top: 104px; }
.mc-empty-img { width: 140px; height: 140px; object-fit: contain; }
.mc-empty-text { font-size: 13px; color: var(--t-fg-999); margin-top: 3px; }
</style>
