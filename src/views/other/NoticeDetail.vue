<template>
  <div class="nd-page">
    <div class="nd-nav">
      <div class="nd-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/common/back_black.png" alt="返回" />
      </div>
    </div>
    <div class="nd-body">
      <h1 class="nd-title">{{ detail ? detail.title : '公告详情' }}</h1>
      <div class="nd-time">{{ detail ? timeText : '' }}</div>
      <div class="nd-content" v-if="detail" v-html="detail.content"></div>
      <div class="nd-content nd-empty" v-else>暂无公告内容</div>
    </div>
    <div v-if="toast" class="nd-toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getNoticeDetail } from './noticeDetailsData.js'
const router = useRouter()
const route = useRoute()
const toast = ref('')
// 原站详情页按 id 取 /api/index/afficheDetail/ids/{id} 的实测数据
const detail = computed(() => getNoticeDetail(String(route.query.id || '54')))
const timeText = computed(() => {
  if (!detail.value?.createtime) return ''
  const d = new Date(detail.value.createtime * 1000)
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
})
function goBack() { router.back() }
</script>

<style scoped>
.nd-page { min-height: 100vh; background: var(--t-bg-fff); padding-bottom: 30px; }
.nd-nav { height: 44px; display: flex; align-items: center; }
.nd-back { position: absolute; left: 13px; top: 15px; width: 8px; height: 14px; display: flex; align-items: center; }
.nd-back img { width: 8px; height: 14px; object-fit: contain; }
.nd-body { padding: 0 16px; }
/* 原站实测：标题 y=62 18px 两行，时间 y=128 11px 灰 */
.nd-title { margin: 18px 0 0; font-size: 18px; line-height: 27px; color: var(--t-fg-161616); font-weight: 700; }
.nd-time { margin-top: 12px; font-size: 11px; font-weight: 300; color: #757575; }
.nd-content { margin-top: 16px; }
.nd-toast { position: fixed; left: 50%; top: 46%; transform: translate(-50%, -50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); font-size: 14px; padding: 10px 18px; border-radius: 6px; z-index: 99; }
</style>

<!-- 富文本正文全局样式（v-html 不受 scoped 影响） -->
<style>
.nd-content p { font-size: 14px; line-height: 1.75; color: var(--t-fg-333); margin: 0 0 6px; word-break: break-word; }
.nd-content img { display: block; width: 100%; height: auto; margin: 12px 0; }
.nd-content strong, .nd-content b { font-weight: 700; }
.nd-content span[style*="337FE5"], .nd-content b[style*="337FE5"] { color: #337fe5; }
</style>
