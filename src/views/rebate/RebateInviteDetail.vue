<template>
  <div class="ri-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">被邀请人清单</div>
    </div>

    <!-- 原站实测：表头 y=60 h=48，5 列 8px 灰字 -->
    <div class="ri-head">
      <div class="ri-th" v-for="h in heads" :key="h">{{ h }}</div>
    </div>

    <!-- 原站实测：空态图 x=125 y=212 140×140，文字 y=355 -->
    <div class="ri-empty">
      <img class="u-empty-light" src="@/assets/images/market/empty_box.png" alt="" />
        <img class="u-empty-dark" src="@/assets/images/home/search-empty.png" alt="" />
      <div class="ri-empty-text u-empty-text">目前没有任何数据</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import emptyImg from '@/assets/images/consign/search_empty.png'
const router = useRouter()
const heads = ['昵称', '加入时间', '首次交易日期', '总交易金额', '本自然月交易金额']
function goBack() { router.back() }
</script>

<style scoped>
.ri-page { min-height: 100vh; background: var(--t-bg-f5f6fa); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; background: var(--t-bg-f7f8fa); }
.nav-back { position: absolute; left: 13px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 8px; height: 14px; object-fit: contain; }
.nav-title { font-size: 17px; font-weight: 700; color: var(--t-fg-000); }
/* 原站实测：表头为带黑色细边框的表格 y=60 h=48 */
.ri-head { display: flex; height: 48px; align-items: stretch; margin: 8px 12px 0; }
.ri-th { font-size: 8px; color: var(--t-fg-555); text-align: center; display: flex; align-items: center; justify-content: center; word-break: break-all; padding: 0 2px; box-sizing: border-box; border: 1px solid #333; margin-right: -1px; }
.ri-th:nth-child(1) { flex: 0 0 50px; }
.ri-th:nth-child(2) { flex: 0 0 70px; }
.ri-th:nth-child(3) { flex: 0 0 86px; }
.ri-th:nth-child(4) { flex: 0 0 86px; }
.ri-th:nth-child(5) { flex: 1; }
.ri-empty { display: flex; flex-direction: column; align-items: center; padding-top: 48px; }
.ri-empty-img { width: 140px; height: 140px; object-fit: contain; }
.ri-empty-text { font-size: 13px; color: var(--t-fg-999); margin-top: 4px; }
</style>
