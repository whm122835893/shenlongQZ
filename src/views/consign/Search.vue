<template>
  <div class="cs-page">
    <!-- 原站实测：顶部搜索栏，返回箭头 x=13，搜索图标 x=66.5，输入框 x=93.5 w=245，搜索文字 x=354.5 -->
    <div class="cs-bar">
      <div class="cs-back" @click="goBack">
        <img src="@/assets/images/consign/back_btn.png" alt="返回" />
      </div>
      <div class="cs-searchbox">
        <img class="cs-searchicon" src="@/assets/images/consign/search3.png" alt="" />
        <input v-model="keyword" class="cs-input" type="text" placeholder="请输入搜索内容" @keyup.enter="doSearch" />
      </div>
      <div class="cs-searchbtn" @click="doSearch">搜索</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const keyword = ref('')
function goBack() { router.back() }
function doSearch() {}
</script>

<style scoped>
.cs-page { min-height: 100vh; background: var(--t-bg-fff); }
/* 原站实测：搜索框灰底胶囊 x≈73 内放大镜+占位，搜索文字在框外右侧 x=354 */
.cs-bar { position: relative; display: flex; align-items: center; height: 44px; padding-left: 50px; padding-right: 16px; }
.cs-back { position: absolute; left: 13px; top: 0; height: 44px; width: 26px; display: flex; align-items: center; }
.cs-back img { width: 8px; height: 14px; object-fit: contain; }
.cs-searchbox { flex: 1; height: 32px; background: var(--t-bg-f5f5f7); border-radius: 16px; display: flex; align-items: center; padding: 0 12px; }
.cs-searchicon { width: 16px; height: 16px; object-fit: contain; margin-right: 6px; opacity: .6; }
.cs-input { flex: 1; border: none; outline: none; font-size: 12px; color: #303339; background: transparent; }
.cs-input::placeholder { color: var(--t-fg-909399); }
.cs-searchbtn { font-size: 13px; color: #303339; margin-left: 10px; white-space: nowrap; }
[data-theme="dark"] .cs-searchbtn { color: #ededed; }
</style>
