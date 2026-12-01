<template>
  <div class="wd-page">
    <div class="wd-nav">
      <div class="wd-back" @click="goBack">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
      </div>
      <div class="wd-nav-title">谣言曝光</div>
      <div class="wd-nav-ph"></div>
    </div>

    <div class="wd-article">
      <div class="wd-tag">{{ detail.tag }}</div>
      <div class="wd-title">{{ detail.title }}</div>
      <div class="wd-meta">
        <span class="wd-author">{{ detail.author }}</span>
        <span class="wd-time">{{ detail.time }}</span>
      </div>
      <div class="wd-divider"></div>
      <div class="wd-body">
        <p v-for="(p, i) in detail.paragraphs" :key="i">{{ p }}</p>
      </div>
    </div>

    <div class="wd-tip">本文为演示示例数据</div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { WALL_DETAILS } from '@/data/sampleData.js'

const router = useRouter()
const detail = WALL_DETAILS
function goBack() { router.back() }
</script>

<style scoped>
.wd-page { min-height: 100vh; background: var(--c-bg-card); }
.wd-nav { display: flex; align-items: center; justify-content: space-between; height: 44px; border-bottom: 1px solid var(--c-line); padding: 0 14px; }
.wd-back { width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; color: var(--c-text); }
.wd-nav-title { font-size: 16px; font-weight: 600; color: var(--c-text); }
.wd-nav-ph { width: 24px; }
.wd-article { padding: 20px 18px; }
.wd-tag { display: inline-block; font-size: 10px; color: #fff; background: #c0392b; padding: 3px 10px; border-radius: 10px; }
.wd-title { font-size: 20px; font-weight: 700; color: var(--c-text); line-height: 1.5; margin-top: 12px; }
.wd-meta { display: flex; align-items: center; gap: 12px; margin-top: 14px; }
.wd-author { font-size: 12px; color: var(--c-text-2); }
.wd-time { font-size: 11px; color: var(--c-text-3); }
.wd-divider { height: 1px; background: var(--c-line); margin: 18px 0; }
.wd-body p { font-size: 14px; color: var(--c-text); line-height: 1.9; margin: 0 0 14px; text-align: justify; }
.wd-tip { text-align: center; font-size: 11px; color: var(--c-text-3); padding: 10px 0 40px; }
</style>
