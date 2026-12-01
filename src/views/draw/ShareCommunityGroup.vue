<template>
  <div class="sg-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <svg class="dark-invert" viewBox="0 0 24 24" width="14" height="24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
      </div>
      <div class="nav-title">分享</div>
    </div>

    <div class="sg-topbar">
      <div class="sg-bar-left">分享社群，已获得 <b>0</b> 积分</div>
      <div class="sg-bar-right" @click="noop">分享图片</div>
    </div>

    <div class="sg-body">
      <div class="sg-upload-label">上传图片:</div>
      <div class="sg-upload-box" @click="noop"></div>
      <div class="sg-upload-tip">上传截图，图片大小限制5M内，数量3张</div>

      <div class="sg-table-head">
        <span>日期</span><span>上传图片数量</span><span>审核结果</span>
      </div>

      <div class="sg-rule" @click="noop">分享社群规则</div>
    </div>

    <div class="sg-submit" @click="noop">提交</div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() { router.back() }
function noop() {}
</script>

<style scoped>
.sg-page { min-height: 100vh; background: var(--t-bg-f5f5f5); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; background: var(--t-bg-fff); }
.nav-back { position: absolute; left: 5px; width: 27px; height: 44px; display: flex; align-items: center; }
.nav-title { font-size: 16px; font-weight: 700; color: var(--t-fg-000); }
.sg-topbar { margin: 16px 16px 0; height: 56px; border-radius: 20px; background: #302920; display: flex; align-items: center; justify-content: space-between; padding: 0 20px; box-sizing: border-box; }
.sg-bar-left { font-size: 14px; color: #969696; }
.sg-bar-left b { color: #f4f6fa; font-weight: 400; }
.sg-bar-right { font-size: 14px; color: #f4f6fa; }
.sg-body { padding: 16px 16px 0; }
.sg-upload-label { font-size: 15px; color: var(--t-fg-4a4a4a); }
.sg-upload-box { margin-top: 8px; width: 80px; height: 80px; border-radius: 10px; background: #e8e8e8; }
.sg-upload-tip { margin-top: 16px; font-size: 14px; color: var(--t-fg-999); }
.sg-table-head { margin-top: 36px; display: flex; justify-content: space-between; font-size: 12px; color: #979997; }
.sg-table-head span:nth-child(1) { width: 90px; }
.sg-table-head span:nth-child(2) { width: 90px; text-align: center; }
.sg-table-head span:nth-child(3) { width: 72px; text-align: right; }
.sg-rule { margin: 16px 16px 0; height: 63px; border-radius: 20px; background: #302920; display: flex; align-items: center; padding-left: 16px; font-size: 15px; color: var(--t-fg-000); }
.sg-submit { margin: 11px 16px 0; height: 45px; background: #141416; color: var(--t-fg-fff); font-size: 15px; font-weight: 400; display: flex; align-items: center; justify-content: center; }
</style>
