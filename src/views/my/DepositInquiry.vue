<template>
  <div class="di-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">存证查询</div>
    </div>

    <div class="di-body">
      <div class="di-section-title">请输入区块链信息</div>
      <textarea class="di-textarea" v-model="keyword" placeholder="可输入合约地址"></textarea>

      <div class="di-section-title di-result-title">查询结果</div>
      <div class="di-result-box">
        <div class="di-result-placeholder">这里显示查询结果</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const keyword = ref('')
function goBack() { router.back() }
</script>

<style scoped>
.di-page { min-height: 100vh; background: var(--t-bg-f8f9fc); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; background: var(--t-bg-fff); }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 16px; font-weight: 600; color: var(--t-fg-000); }

.di-body { padding: 16px; }
.di-section-title { font-size: 14px; color: var(--t-fg-333); font-weight: 700; margin-bottom: 10px; }
.di-textarea {
  width: 100%; height: 90px; box-sizing: border-box; border: 1px solid var(--t-bd-e5e5e5); border-radius: 6px;
  padding: 10px; font-size: 14px; color: var(--t-fg-333); background: var(--t-bg-fff); outline: none; resize: none;
}
.di-textarea::placeholder { color: var(--t-fg-c8c8c8); }
.di-result-title { margin-top: 20px; }
.di-result-box { background: var(--t-bg-fff); border: 1px solid var(--t-bd-e5e5e5); border-radius: 6px; min-height: 90px; padding: 10px; }
.di-result-placeholder { font-size: 14px; color: var(--t-fg-c8c8c8); }
</style>
