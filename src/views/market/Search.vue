<template>
  <div class="search-page">
    <!-- 顶部搜索栏：全宽胶囊搜索框，返回箭头内置框内（原站搜索页实测） -->
    <div class="sp-header">
      <div class="sp-searchbox">
        <div class="sp-sb-back" @click="goBack">
          <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
        </div>
        <input
          v-model="keyword"
          class="sp-sb-input"
          type="search"
          placeholder="请输入内容"
          @keyup.enter="doSearch"
        />
      </div>
    </div>

    <!-- 分类 Tab：数字藏品 / 盲盒 -->
    <div class="sp-tabs">
      <div
        v-for="t in tabs"
        :key="t"
        class="sp-tab"
        :class="{ active: currentTab === t }"
        @click="currentTab = t"
      >
        {{ t }}
        <div v-if="currentTab === t" class="sp-tab-line"></div>
      </div>
    </div>

    <!-- 数字藏品两列网格 -->
    <div v-if="currentTab === '数字藏品'" class="sp-grid">
      <div v-for="g in filteredGoods" :key="g.id" class="sp-card" @click="goDetail(g)">
        <div class="sp-card-img-wrap">
          <img class="sp-card-img" :src="g.img" :alt="g.name" />
        </div>
        <div class="sp-card-name">{{ g.name }}</div>
        <div class="sp-card-sub">发行 {{ g.total_num }}</div>
        <div class="sp-card-price">¥ {{ g.price }}</div>
      </div>
    </div>

    <!-- 盲盒 Tab（原站当前无数据，空态） -->
    <div v-else class="sp-empty">
      <img class="u-empty-light" src="@/assets/images/market/empty_box.png" alt="" />
        <img class="u-empty-dark" src="@/assets/images/home/search-empty.png" alt="" />
      <div class="u-empty-text">目前没有任何数据</div>
    </div>

    <!-- 搜索无结果空态 -->
    <div v-if="currentTab === '数字藏品' && filteredGoods.length === 0" class="sp-empty">
      <img class="u-empty-light" src="@/assets/images/market/empty_box.png" alt="" />
        <img class="u-empty-dark" src="@/assets/images/home/search-empty.png" alt="" />
      <div class="u-empty-text">目前没有任何数据</div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { SEARCH_GOODS } from '@/mock/marketChainData.js'
import emptyImg from '@/assets/images/market/search_empty.png'

const router = useRouter()
const keyword = ref('')
const currentTab = ref('数字藏品')
const tabs = ['数字藏品', '盲盒']

const filteredGoods = computed(() => {
  const k = keyword.value.trim()
  if (!k) return SEARCH_GOODS
  return SEARCH_GOODS.filter((g) => g.name.includes(k))
})

function doSearch() {
  // 输入即实时过滤，回车不做额外跳转
}
function goDetail(g) {
  router.push({ path: '/pages/market/marketGoodsList', query: { id: g.id } })
}
function goBack() {
  router.back()
}
</script>

<style scoped>
.search-page {
  min-height: 100vh;
  background: var(--t-bg-fff);
  padding-bottom: 24px;
}
.sp-header {
  display: flex;
  align-items: center;
  height: 58px;
  padding: 7px 16px 0;
}
.sp-searchbox {
  flex: 1;
  height: 37px;
  box-sizing: border-box;
  background: var(--t-bg-fff);
  border: 1px solid var(--t-bg-fff);
  border-radius: 6px; /* 按用户要求圆角改 6px */
  box-shadow: 0 20px 41px rgba(59, 64, 86, 0.15);
  display: flex;
  align-items: center;
  padding: 0 12px;
  gap: 8px;
}
.sp-sb-back {
  width: 8px;
  height: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  cursor: pointer;
}
.sp-sb-back img {
  width: 8px;
  height: 14px;
  object-fit: contain;
}
.sp-sb-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 14px;
  color: var(--t-fg-333);
  min-width: 0;
}
.sp-sb-input::placeholder {
  color: var(--t-fg-999);
}
.sp-tabs {
  display: flex;
  height: 44px;
  border-bottom: 1px solid var(--t-bd-f0f0f0);
  padding: 0 16px;
}
.sp-tab {
  position: relative;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  color: var(--t-fg-666);
}
.sp-tab.active {
  color: var(--t-fg-111);
  font-weight: 600;
  font-size: 16px;
}
.sp-tab-line {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 3px;
  background: #ffc833;
  border-radius: 2px;
}
.sp-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px 10px;
  padding: 14px 12px;
}
.sp-card {
  background: var(--t-bg-fff);
}
.sp-card-img-wrap {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 8px;
  overflow: hidden;
  background: var(--t-bg-f5f5f5);
}
.sp-card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.sp-card-name {
  font-size: 14px;
  color: var(--t-fg-111);
  font-weight: 500;
  margin-top: 8px;
}
.sp-card-sub {
  font-size: 11px;
  color: var(--t-fg-999);
  margin-top: 3px;
}
.sp-card-price {
  font-size: 14px;
  color: var(--t-fg-111);
  font-weight: 600;
  margin-top: 4px;
}
.sp-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 80px;
  color: var(--t-fg-999);
  font-size: 13px;
  gap: 12px;
}
.sp-empty img {
  width: 120px;
  height: 120px;
  object-fit: contain;
}
</style>
