<template>
  <div class="wv-page">
    <div class="wv-nav">
      <div class="wv-back" @click="goBack">
        <svg class="dark-invert" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </div>
      <div class="wv-title">{{ title }}</div>
    </div>
    <iframe class="wv-frame" :src="frameSrc" frameborder="0" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
const route = useRoute()
const router = useRouter()

// 协议正文 HTML 已本地化到 public/agreement/，只接受本地 key，绝不加载外部 URL
const name = computed(() => route.query.name || '')
const title = computed(() => {
  if (name.value === '用户协议') return '用户协议'
  if (name.value === '隐私保护协议') return '隐私保护协议'
  return name.value || '网页'
})
const frameSrc = computed(() => {
  const key = String(route.query.url || '')
  // 白名单：只映射到本地协议文件；其他一律回退本地，杜绝外链依赖
  if (key.includes('usageterms')) return '/agreement/usageterms.html'
  if (key.includes('agreement')) return '/agreement/agreement.html'
  return '/agreement/usageterms.html'
})
function goBack() { router.back() }
</script>

<style scoped>
/* 原站实测: 标题栏 @0,0 390x44 白底; 返回 @5,7 27x27; 标题 @70,7 250x30 16px700 #000 居中; iframe @0,44 390x800 */
.wv-page { min-height: 100vh; background: var(--t-bg-fff); }
.wv-nav { position: relative; height: 44px; background: var(--t-bg-fff); display: flex; align-items: center; justify-content: center; }
.wv-back { position: absolute; left: 5px; top: 7px; width: 27px; height: 27px; display: flex; align-items: center; justify-content: flex-start; }
.wv-title { font-size: 16px; font-weight: 700; color: var(--t-fg-000); line-height: 30px; }
.wv-frame { position: absolute; display: block; left: 0; top: 44px; width: 390px; height: calc(100vh - 44px); border: 0; }
</style>
