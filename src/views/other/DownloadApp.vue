<template>
  <div class="da-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">App下载</div>
    </div>

    <div class="da-brand">
      <img class="da-logo" src="@/assets/images/logo/logo.png" alt="" />
      <div class="da-name">彪子文创</div>
      <div class="da-slogan">数字藏品交易平台，随时随地开启收藏之旅</div>
    </div>

    <div class="da-btns">
      <div class="da-btn da-btn-android" @click="downloadAndroid">Android 下载</div>
      <div class="da-btn da-btn-ios" @click="downloadIos">iOS 下载</div>
    </div>

    <div class="da-note">
      <div class="da-note-title">下载说明</div>
      <div class="da-note-item"><span class="da-dot"></span>Android：点击后将下载安装包，请允许浏览器安装未知应用</div>
      <div class="da-note-item"><span class="da-dot"></span>iOS：点击后跳转下载页，按提示完成安装</div>
      <div class="da-note-item"><span class="da-dot"></span>推荐使用最新版本 App，获得更完整的交易体验</div>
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
function downloadAndroid() { showToast('请允许浏览器安装未知应用') }
function downloadIos() { showToast('请按提示完成安装') }
</script>

<style scoped>
.da-page { min-height: 100vh; background: var(--t-bg-fff); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 17px; font-weight: 700; color: var(--t-fg-000); }
/* 原站实测：品牌卡 x=16 y=60 w=358 h=218，logo x=158 y=97 74×74 */
.da-brand { width: 358px; margin: 16px auto 0; background: #f7f7f8; border-radius: 14px; padding: 24px 0 22px; text-align: center; }
.da-logo { width: 74px; height: 74px; object-fit: cover; border-radius: 14px; margin: 0 auto; }
.da-name { font-size: 20px; font-weight: 700; color: var(--t-fg-111); margin-top: 12px; }
.da-slogan { font-size: 12px; color: var(--t-fg-999); margin-top: 8px; }
.da-btns { padding: 20px 20px 0; display: flex; flex-direction: column; gap: 12px; }
.da-btn { height: 48px; border-radius: 24px; font-size: 15px; font-weight: 600; display: flex; align-items: center; justify-content: center; }
.da-btn-android { background: #fcc82b; color: var(--t-fg-000); }
.da-btn-ios { background: var(--t-bg-fff); color: var(--t-fg-000); border: 1px solid var(--t-bd-e5e5e5); }
.da-note { width: 358px; margin: 18px auto 0; background: #f7f7f8; border-radius: 14px; padding: 18px 16px; }
.da-note-title { font-size: 15px; font-weight: 700; color: var(--t-fg-222); }
.da-note-item { font-size: 12px; color: #8a8a8a; line-height: 1.7; margin-top: 10px; display: flex; }
.da-dot { width: 5px; height: 5px; border-radius: 50%; background: #fbc72b; margin: 7px 8px 0 0; flex-shrink: 0; }
.toast { position: fixed; left: 50%; top: 46%; transform: translate(-50%, -50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); font-size: 14px; padding: 10px 18px; border-radius: 6px; z-index: 99; }
</style>
