<template>
  <div class="privacy-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">隐私设置</div>
    </div>

    <div class="privacy-body">
      <div class="privacy-card">
        <div class="privacy-row">
          <span>对外隐藏所有数字藏品</span>
          <div class="switch" :class="{ on: hidden }" @click="hidden = !hidden">
            <div class="switch-dot" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
// 原站实测开关为开启态（黑色）
const hidden = ref(true)
function goBack() { router.back() }
</script>

<style scoped>
.privacy-page { min-height: 100vh; background: var(--t-bg-fff); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 16px; font-weight: 600; color: var(--t-fg-111); }
.privacy-body { padding: 8px 12px; }
.privacy-card { background: var(--t-bg-f6f6f6); border-radius: 12px; padding: 0 14px; }
.privacy-row { display: flex; align-items: center; justify-content: space-between; height: 58px; font-size: 14px; color: var(--t-fg-111); }
.switch { width: 40px; height: 22px; border-radius: 11px; background: #e0e0e0; position: relative; transition: background .2s; }
.switch.on { background: #1a1a1a; }
.switch-dot { position: absolute; top: 2px; left: 2px; width: 18px; height: 18px; border-radius: 50%; background: var(--t-bg-fff); box-shadow: 0 1px 3px rgba(0,0,0,.2); transition: left .2s; }
.switch.on .switch-dot { left: 20px; }
</style>
