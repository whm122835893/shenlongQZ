<template>
  <div class="cs-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <svg class="dark-invert" viewBox="0 0 24 24" width="14" height="24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
      </div>
      <div class="nav-title">分享</div>
    </div>

    <!-- 原站实测：深褐横条 x=16 y=60 w=358 h=56 圆角20 -->
    <div class="cs-topbar">
      <div class="cs-bar-left">您已成功获得助力 <b>0</b> 次</div>
      <div class="cs-bar-right" @click="noop">分享图片</div>
    </div>

    <div class="cs-body">
      <div class="cs-upload-label">上传图片:</div>
      <div class="cs-upload-box" @click="noop"></div>
      <div class="cs-upload-tip">上传截图，图片大小限制5M内，数量3张</div>

      <div class="cs-table-head">
        <span>日期</span><span>上传图片数量</span><span>审核结果</span>
      </div>
      <div class="cs-empty">
        <svg class="cs-empty-icon" viewBox="0 0 100 100" fill="none" stroke="#c0c4cc" stroke-width="3">
          <path d="M28 20h30l16 16v44H28z"/><path d="M58 20v16h16"/><path d="M38 52h26M38 62h26M38 72h16"/>
          <circle cx="70" cy="70" r="16" fill="#f5f5f5"/><path d="M64 70h12" stroke="#c0c4cc" stroke-width="3"/>
        </svg>
        <div class="cs-empty-text">暂无分享记录</div>
      </div>

      <div class="cs-rule" @click="noop">分享社群规则</div>
    </div>

    <div class="cs-submit" @click="noop">提交</div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() { router.back() }
function noop() {}
</script>

<style scoped>
.cs-page { min-height: 100vh; background: var(--t-bg-f5f5f5); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; background: var(--t-bg-fff); }
.nav-back { position: absolute; left: 5px; width: 27px; height: 44px; display: flex; align-items: center; }
.nav-title { font-size: 16px; font-weight: 700; color: var(--t-fg-000); }
.cs-topbar { margin: 16px 16px 0; height: 56px; border-radius: 20px; background: #302920; display: flex; align-items: center; justify-content: space-between; padding: 0 20px; box-sizing: border-box; }
.cs-bar-left { font-size: 14px; color: #969696; }
.cs-bar-left b { color: #f4f6fa; font-weight: 400; }
.cs-bar-right { font-size: 14px; color: #f4f6fa; }
.cs-body { padding: 16px 16px 0; }
.cs-upload-label { font-size: 15px; color: var(--t-fg-4a4a4a); }
.cs-upload-box { margin-top: 8px; width: 80px; height: 80px; border-radius: 10px; background: #e8e8e8; }
.cs-upload-tip { margin-top: 16px; font-size: 14px; color: var(--t-fg-999); }
.cs-table-head { margin-top: 36px; display: flex; justify-content: space-between; font-size: 12px; color: #979997; }
.cs-table-head span:nth-child(1) { width: 90px; }
.cs-table-head span:nth-child(2) { width: 90px; text-align: center; }
.cs-table-head span:nth-child(3) { width: 72px; text-align: right; }
.cs-empty { margin-top: 20px; display: flex; flex-direction: column; align-items: center; }
.cs-empty-icon { width: 90px; height: 90px; }
.cs-empty-text { margin-top: 4px; font-size: 14px; color: var(--t-fg-c0c4cc); }
.cs-rule { margin: 26px 16px 0; height: 66px; border-radius: 20px; background: #302920; display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 700; color: var(--t-fg-4a4a4a); }
.cs-submit { position: fixed; left: 20px; right: 20px; bottom: 15px; height: 47px; border-radius: 10px; background: #fbc72b; color: var(--t-fg-000); font-size: 15px; font-weight: 600; display: flex; align-items: center; justify-content: center; }
</style>
