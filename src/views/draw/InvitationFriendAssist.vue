<template>
  <div class="ia-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <svg class="dark-invert" viewBox="0 0 24 24" width="14" height="24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
      </div>
      <div class="nav-title">邀请好友助力</div>
    </div>

    <!-- 原站实测：黄色"邀请"按钮 x=16 y=70 w=358 h=47 圆角 -->
    <div class="ia-invite" @click="noop">邀请</div>

    <!-- 深褐横条 x=16 y=132 w=358 h=50 -->
    <div class="ia-bar">您已成功获得助力 <b>0</b> 次</div>

    <div class="ia-table-head">
      <span>日期</span><span>用户类型</span><span>为您助力用户</span><span>结果</span>
    </div>
    <div class="ia-empty">
      <svg class="ia-empty-icon" viewBox="0 0 100 100" fill="none" stroke="#c0c4cc" stroke-width="3">
        <path d="M28 20h30l16 16v44H28z"/><path d="M58 20v16h16"/><path d="M38 52h26M38 62h26M38 72h16"/>
        <circle cx="70" cy="70" r="16" fill="#f5f5f5"/><path d="M64 70h12" stroke="#c0c4cc" stroke-width="3"/>
      </svg>
      <div class="ia-empty-text">数据为空</div>
    </div>

    <!-- 深褐规则按钮 x=16 y=373 w=358 h=66 -->
    <div class="ia-rule" @click="noop">助力规则</div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() { router.back() }
function noop() {}
</script>

<style scoped>
.ia-page { min-height: 100vh; background: var(--t-bg-f5f5f5); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; background: var(--t-bg-fff); }
.nav-back { position: absolute; left: 5px; width: 27px; height: 44px; display: flex; align-items: center; }
.nav-title { font-size: 16px; font-weight: 700; color: var(--t-fg-000); }
.ia-invite { margin: 26px 16px 0; height: 47px; border-radius: 8px; background: #fbc72b; color: var(--t-fg-000); font-size: 15px; font-weight: 600; display: flex; align-items: center; justify-content: center; }
.ia-bar { margin: 15px 16px 0; height: 50px; border-radius: 20px; background: #302920; display: flex; align-items: center; justify-content: center; font-size: 14px; color: #969696; }
.ia-bar b { color: #f4f6fa; font-weight: 400; }
.ia-table-head { margin: 16px 16px 0; display: flex; justify-content: space-between; font-size: 12px; color: #979997; }
.ia-table-head span:nth-child(1) { width: 60px; }
.ia-table-head span:nth-child(2) { width: 78px; text-align: center; }
.ia-table-head span:nth-child(3) { width: 110px; text-align: center; }
.ia-table-head span:nth-child(4) { width: 60px; text-align: right; }
.ia-empty { margin-top: 18px; display: flex; flex-direction: column; align-items: center; }
.ia-empty-icon { width: 90px; height: 90px; }
.ia-empty-text { margin-top: 2px; font-size: 14px; color: var(--t-fg-c0c4cc); }
.ia-rule { margin: 21px 16px 0; height: 66px; border-radius: 20px; background: #302920; display: flex; align-items: center; padding-left: 40px; font-size: 16px; font-weight: 700; color: var(--t-fg-4a4a4a); }
</style>
