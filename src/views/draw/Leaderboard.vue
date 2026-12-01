<template>
  <div class="dl-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <svg class="dark-invert" viewBox="0 0 24 24" width="14" height="24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
      </div>
      <div class="nav-title">参与人数</div>
    </div>
    <!-- 原站实测：深褐横条 x=0 y=60 w=390 h=56 -->
    <div class="dl-bar"><span>参与人数</span> <b>0</b> <span>人</span></div>
    <!-- 底部黄色按钮 x=7.8 y=767 w=374 h=47 -->
    <div class="dl-bottom" @click="goInvite">邀请好友助力</div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() { router.back() }
function goInvite() { router.push('/pages/draw/InvitationFriendAssist/InvitationFriendAssist') }
</script>

<style scoped>
.dl-page { min-height: 100vh; background: var(--t-bg-f5f5f5); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; background: var(--t-bg-fff); }
.nav-back { position: absolute; left: 5px; width: 27px; height: 44px; display: flex; align-items: center; }
.nav-title { font-size: 16px; font-weight: 700; color: var(--t-fg-000); }
.dl-bar { margin: 16px 8px 0; height: 56px; background: #302920; border-radius: 20px; display: flex; align-items: center; justify-content: center; gap: 3px; font-size: 14px; color: #969696; }
.dl-bar b { font-weight: 700; color: #969696; }
.dl-bottom { position: fixed; left: 8px; right: 8px; bottom: 30px; height: 47px; border-radius: 8px; background: #fbc72b; color: var(--t-fg-000); font-size: 15px; font-weight: 600; display: flex; align-items: center; justify-content: center; }
</style>
