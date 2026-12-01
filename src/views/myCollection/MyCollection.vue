<template>
  <div class="mc-page">
    <div class="mc-header">
      <div class="mc-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="mc-tabs">
        <span v-for="t in tabs" :key="t" class="mc-tab" :class="{ on: cur === t }" @click="cur = t">{{ t }}</span>
      </div>
    </div>
    <div class="mc-grid">
      <div class="mc-card" v-for="(it, i) in collections" :key="i" @click="goDetail(it)">
        <div class="mc-img-wrap">
          <img v-if="it.img" class="mc-img" :src="it.img" :alt="it.name" />
          <div v-else class="mc-img-placeholder"></div>
        </div>
        <div class="mc-name">{{ it.name }}</div>
        <div class="mc-num">持有共{{ it.num }}个</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { usePullRefresh } from '@/composables/usePullRefresh'
import gongfuCat from '@/assets/images/collection/gongfu_cat.jpg'
const router = useRouter()
const tabs = ['藏品', '盲盒', '已售出', '已赠送']
const cur = ref('藏品')
// 原站实测：已登录 3 件藏品（悟空/瑞雪图原站加载失败灰占位）；未登录 401 时内容区完全空白
const loggedIn = !!localStorage.getItem('token')
// 原站数据快照：下拉刷新时重新赋值，模拟重新拉取
const collectionSnapshot = [
  { name: '寅虎', num: 2, img: gongfuCat, collectionId: 33 },
  { name: '申猴', num: 2, img: '', collectionId: 20 },
  { name: '卯兔', num: 1, img: '', collectionId: 19 },
]
const collections = ref(loggedIn ? [...collectionSnapshot] : [])
function goBack() { router.back() }
// 下拉刷新（原站 mescroll：我的藏品可下拉重新加载）
usePullRefresh(async () => {
  await new Promise((r) => setTimeout(r, 500))
  collections.value = loggedIn ? [...collectionSnapshot] : []
})
function goDetail(it) { router.push({ path: '/pages/myCollection/collectionDetails', query: { id: it.collectionId } }) }
</script>

<style scoped>
.mc-page { min-height: 100vh; background: var(--t-bg-fff); }
.mc-header { display: flex; align-items: center; height: 44px; padding: 0 10px; }
.mc-back { width: 24px; display: flex; align-items: center; }
.mc-back img { width: 10px; height: 18px; object-fit: contain; }
.mc-tabs { display: flex; gap: 16px; align-items: center; }
.mc-tab { font-size: 14px; color: var(--t-fg-666); position: relative; }
.mc-tab.on { font-size: 18px; color: var(--t-fg-333); font-weight: 600; }
.mc-refresh { text-align: center; font-size: 14px; color: #808080; padding-top: 4px; }
/* 原站实测：图 x=10 y=52 172×172，卡片两列（整体浅灰圆角容器），名称 y=238 14px，持有数 y=270 10px */
.mc-grid { display: grid; grid-template-columns: 172px 172px; column-gap: 26px; row-gap: 16px; padding: 4px 10px 0; }
.mc-card { width: 172px; background: var(--t-bg-f6f6f6); border-radius: 10px; padding: 0 0 14px; overflow: hidden; }
.mc-img-wrap { width: 172px; height: 172px; }
.mc-img { width: 172px; height: 172px; object-fit: cover; }
.mc-img-placeholder { width: 172px; height: 172px; background: #ededed; }
.mc-name { font-size: 14px; color: #0c0c0c; margin-top: 12px; padding: 0 8px; }
.mc-num { font-size: 10px; color: #6c6b6b; margin-top: 10px; padding: 0 8px; }
</style>
