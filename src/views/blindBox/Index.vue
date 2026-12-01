<template>
  <div class="bb-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">我的盲盒</div>
    </div>

    <div class="bb-center">
      <div class="bb-total">共有<span class="bb-num"></span>个</div>
      <div class="bb-open-all" @click="openAll">一键开启</div>
      <div class="bb-tip">一次最多打开10个盲盒</div>
    </div>

    <div class="bb-bottom">
      <div class="bb-btn bb-btn-gray" @click="consign">立即寄售</div>
      <div class="bb-btn bb-btn-yellow" @click="openOne">逐个拆开</div>
    </div>
    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const toast = ref('')
function goBack() { router.back() }
function showToast(m) { toast.value = m; setTimeout(() => (toast.value = ''), 1200) }
function openAll() { showToast('暂无盲盒') }
function consign() { showToast('暂无可寄售的盲盒') }
function openOne() { showToast('暂无盲盒') }
</script>

<style scoped>
.bb-page { min-height: 100vh; background: var(--t-bg-fff); position: relative; }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 17px; font-weight: 700; color: var(--t-fg-000); }
.bb-center { position: absolute; left: 0; right: 0; top: 587px; display: flex; flex-direction: column; align-items: center; }
.bb-total { font-size: 12px; font-weight: 500; color: var(--t-fg-333); text-align: center; }
.bb-num { color: var(--t-fg-333); }
.bb-open-all { width: 260px; height: 45px; margin-top: 18px; background: #fbc72b; color: var(--t-fg-000); font-size: 15px; font-weight: 600; border-radius: 10px; display: flex; align-items: center; justify-content: center; }
.bb-tip { font-size: 12px; color: var(--t-fg-000); margin-top: 12px; }
.bb-bottom { position: fixed; left: 0; right: 0; bottom: 0; padding: 10px 20px 24px; background: var(--t-bg-fff); display: flex; gap: 18px; }
.bb-btn { height: 47px; flex: 1; font-size: 15px; font-weight: 600; display: flex; align-items: center; justify-content: center; color: var(--t-fg-000); }
.bb-btn-gray { background: var(--t-bg-f1f0f0); border-radius: 26px; }
.bb-btn-yellow { background: #fbc72b; border-radius: 10px; }
.toast { position: fixed; left: 50%; top: 46%; transform: translate(-50%, -50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); font-size: 14px; padding: 10px 18px; border-radius: 6px; z-index: 99; }
</style>
