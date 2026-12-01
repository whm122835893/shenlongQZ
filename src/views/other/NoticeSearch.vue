<template>
  <div class="ns-page">
    <div class="ns-nav">
      <div class="ns-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/common/back_black.png" alt="返回" />
      </div>
      <div class="ns-searchbar">
        <svg class="ns-ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#909399" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/></svg>
        <input v-model="keyword" class="ns-input" type="text" placeholder="请输入搜索内容" />
      </div>
      <div class="ns-btn" @click="doSearch">搜索</div>
    </div>
    <div v-if="searched" class="ns-empty">
      <img class="u-empty-light" src="@/assets/images/market/empty_box.png" alt="" />
        <img class="u-empty-dark" src="@/assets/images/home/search-empty.png" alt="" />
      <div class="ns-empty-txt u-empty-text">暂无搜索结果</div>
    </div>
    <div v-if="toast" class="ns-toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const keyword = ref('')
const searched = ref(false)
const toast = ref('')
function doSearch() {
  searched.value = true
  if (!keyword.value) { toast.value = '请输入搜索内容'; setTimeout(() => (toast.value = ''), 1200) }
}
function goBack() { router.back() }
</script>

<style scoped>
/* 原站实测：返回箭头 x=13 y=15 8x14；搜索框 x=52 y=8 288x30 圆角15 灰底；搜索按钮 x=352 y=16 14px */
.ns-page { min-height: 100vh; background: var(--t-bg-fff); }
.ns-nav { position: relative; display: flex; align-items: center; height: 44px; padding-right: 12px; }
.ns-back { position: absolute; left: 13px; top: 15px; width: 8px; height: 14px; display: flex; align-items: center; }
.ns-back img { width: 8px; height: 14px; object-fit: contain; }
.ns-searchbar { display: flex; align-items: center; width: 288px; height: 30px; margin-left: 42px; padding: 0 10px; background: var(--t-bg-f5f5f7); border-radius: 15px; }
.ns-ico { flex: none; }
.ns-input { flex: 1; border: 0; outline: 0; background: transparent; margin-left: 6px; font-size: 14px; color: #303133; }
.ns-input::placeholder { color: var(--t-fg-909399); }
.ns-btn { margin-left: 8px; font-size: 14px; color: #303133; }
.ns-empty { display: flex; flex-direction: column; align-items: center; padding-top: 120px; }
.ns-empty img { width: 140px; height: 140px; object-fit: contain; }
.ns-empty-txt { margin-top: 10px; font-size: 14px; color: var(--t-fg-999); }
.ns-toast { position: fixed; left: 50%; top: 46%; transform: translate(-50%, -50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); font-size: 14px; padding: 10px 18px; border-radius: 6px; z-index: 99; }
[data-theme="dark"] .ns-btn { color: #ededed; }
</style>
