<template>
  <div class="as-page">
    <div class="as-nav">
      <div class="as-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/common/back_black.png" alt="返回" />
      </div>
      <div class="as-title">活动中心</div>
    </div>
    <div class="as-entries">
      <div class="as-entry" @click="showTip('最新活动')">
        <svg class="as-ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#606266" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 8v.5M12 11v5" stroke-linecap="round"/></svg>
        <span class="as-entry-txt">最新活动</span>
      </div>
      <div class="as-entry" @click="showTip('抽奖中心')">
        <svg class="as-ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#606266" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 8v.5M12 11v5" stroke-linecap="round"/></svg>
        <span class="as-entry-txt">抽奖中心</span>
      </div>
    </div>
    <div class="as-empty">
      <img class="u-empty-light" src="@/assets/images/market/empty_box.png" alt="" />
        <img class="u-empty-dark" src="@/assets/images/home/search-empty.png" alt="" />
      <div class="u-empty-text">目前没有任何数据</div>
    </div>
    <div v-if="toast" class="as-toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const toast = ref('')
function goBack() { router.back() }
function showTip(name) { toast.value = name; setTimeout(() => (toast.value = ''), 1200) }
</script>

<style scoped>
/* 原站实测：标题 y=15 17px 700；入口 图标 x=57/245 y=85 16x16，文字 x=93/281 y=83 15px 白色（font-color-white 但背景浅导致偏淡）；空态箱 x=125 y=242 140x140，文字 x=143 y=385 13px#999 */
.as-page { min-height: 100vh; background: var(--t-bg-f4f6fa); }
.as-nav { background: var(--t-bg-f4f6fa); }
.as-nav { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.as-back { position: absolute; left: 13px; top: 15px; width: 8px; height: 14px; display: flex; align-items: center; }
.as-back img { width: 8px; height: 14px; object-fit: contain; }
.as-title { font-size: 17px; font-weight: 700; color: var(--t-fg-000); }
.as-entries { display: flex; justify-content: space-around; padding: 24px 40px 0; }
.as-entry { display: flex; align-items: center; }
.as-ico { flex: none; }
.as-entry-txt { margin-left: 6px; font-size: 15px; color: var(--t-fg-fff); }
.as-empty { display: flex; flex-direction: column; align-items: center; padding-top: 88px; }
.as-empty img { width: 140px; height: 140px; object-fit: contain; }
.as-empty div { margin-top: 4px; font-size: 13px; color: var(--t-fg-999); }
.as-toast { position: fixed; left: 50%; top: 46%; transform: translate(-50%, -50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); font-size: 14px; padding: 10px 18px; border-radius: 6px; z-index: 99; }
</style>
