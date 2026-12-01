<template>
  <div class="el-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">我的委托</div>
    </div>

    <div class="el-tabs">
      <span v-for="t in tabs" :key="t" class="el-tab" :class="{ on: cur === t }" @click="cur = t">{{ t }}</span>
    </div>

    <div class="el-empty">
      <img class="u-empty-light" src="@/assets/images/market/empty_box.png" alt="" />
        <img class="u-empty-dark" src="@/assets/images/home/search-empty.png" alt="" />
      <div class="el-empty-text u-empty-text">目前没有任何数据</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import emptyImg from '@/assets/images/home/search-empty.png'
const router = useRouter()
const tabs = ['全部', '委托中', '已成交', '已取消']
const cur = ref('全部')
function goBack() { router.back() }
</script>

<style scoped>
.el-page { min-height: 100vh; background: var(--t-bg-f5f6fa); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; background: var(--t-bg-f5f6fa); }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 17px; font-weight: 700; color: var(--t-fg-000); }
.el-tabs { display: flex; justify-content: space-around; align-items: center; height: 40px; margin: 6px 14px 0; border: 1px solid var(--t-bd-e5e5e5); border-radius: 10px; padding: 0 4px; background: var(--t-bg-fff); }
.el-tab { font-size: 15px; color: var(--t-fg-999); font-weight: 500; position: relative; padding: 8px 0; }
.el-tab.on { color: #16181f; font-weight: 700; }
.el-tab.on::after { content: ''; position: absolute; left: 50%; transform: translateX(-50%); bottom: 0; width: 18px; height: 3px; border-radius: 2px; background: #000; }
/* 原站实测：空态图 x=125 y=170 140×140，nav 44px → padding-top 126px */
.el-empty { display: flex; flex-direction: column; align-items: center; padding-top: 126px; }
.el-empty-img { width: 140px; height: 140px; object-fit: contain; }
.el-empty-text { font-size: 13px; color: var(--t-fg-999); margin-top: 4px; }
[data-theme="dark"] .el-tab.on { color: #ededed; }
[data-theme="dark"] .el-tab.on::after { background: #ededed; }
</style>
