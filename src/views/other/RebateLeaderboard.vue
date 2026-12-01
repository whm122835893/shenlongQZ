<template>
  <div class="rl-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
    </div>

    <div class="rl-tabs">
      <span v-for="t in tabs" :key="t" class="rl-tab" :class="{ on: cur === t }" @click="cur = t">{{ t }}</span>
    </div>
    <div class="rl-table-head">
      <span class="rl-th-rank">排名</span>
      <span class="rl-th-user">用户</span>
      <span class="rl-th-amount">返佣金额</span>
    </div>

    <div class="rl-empty">
      <img class="u-empty-light" src="@/assets/images/market/empty_box.png" alt="" />
        <img class="u-empty-dark" src="@/assets/images/home/search-empty.png" alt="" />
      <div class="rl-empty-text u-empty-text">目前没有任何数据</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import emptyImg from '@/assets/images/home/search-empty.png'
const router = useRouter()
const tabs = ['日排行', '周排行', '月排行']
const cur = ref('日排行')
function goBack() { router.back() }
</script>

<style scoped>
/* 原站实测：浅灰蓝底 */
.rl-page { min-height: 100vh; background: var(--t-bg-f5f6fa); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; }
.nav-back { position: absolute; left: 16px; top: 0; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
/* 原站实测：tab y=60，均匀分布 */
.rl-tabs { display: flex; justify-content: space-around; padding: 8px 16px 0; }
.rl-tab { font-size: 15px; color: var(--t-fg-666); padding: 6px 0; }
.rl-tab.on { color: var(--t-fg-666); font-weight: 400; }
/* 原站实测：表头 y=91 */
.rl-table-head { display: flex; align-items: center; padding: 12px 32px 0; font-size: 15px; color: var(--t-fg-999); }
.rl-th-rank { width: 60px; }
.rl-th-user { flex: 1; }
.rl-th-amount { width: 90px; text-align: right; }
/* 原站实测：空态图 x=125 y=226 140×140，文字 y=369 */
.rl-empty { display: flex; flex-direction: column; align-items: center; padding-top: 100px; }
.rl-empty-img { width: 140px; height: 140px; object-fit: contain; }
.rl-empty-text { font-size: 13px; color: var(--t-fg-999); margin-top: 3px; }
</style>
