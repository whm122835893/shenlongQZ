<template>
  <div class="cc-page">
    <!-- 顶部导航栏：返回圆钮 + 居中标题（原站 u-navbar 实测） -->
    <div class="cc-navbar">
      <div class="nav-left" @click="router.back()">
      <div class="back-circle">
        <svg class="dark-invert" viewBox="0 0 8 14" width="7" height="13" fill="none" stroke="#1a1a1a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M7 1 L1 7 L7 13" />
        </svg>
      </div>
      </div>
      <div class="nav-title">合成中心</div>
    </div>

    <!-- 活动卡片列表（原站实测：358×140 白卡，左文右图） -->
    <div class="cc-list">
      <div
        v-for="act in activities"
        :key="act.id"
        class="cc-card"
        @click="onActivity(act)"
      >
        <div class="cc-card-left">
          <div class="cc-name">{{ act.title }}</div>
          <div class="cc-time">{{ timeRangeOf(act) }}</div>
          <div class="cc-status" @click.stop="onStatus(act)">
            {{ statusTextOf(act) }}
          </div>
        </div>
        <img class="cc-img" :src="act.image" :alt="act.title" />
      </div>

      <div v-if="!activities.length" class="cc-empty">目前没有任何数据</div>
    </div>

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { getThemeInfo } from '@/api'

const router = useRouter()
const activities = ref([])
const toast = ref('')
const now = ref(Date.now())
let toastTimer = null
let tickTimer = null

/** 原站合成中心时间格式：MM/DD HH:mm - MM/DD HH:mm */
function fmt(md) {
  const d = new Date(md)
  const p = (n) => String(n).padStart(2, '0')
  return `${p(d.getMonth() + 1)}/${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
}
function timeRangeOf(act) {
  return `${fmt(act.real_start_time)} - ${fmt(act.real_end_time)}`
}

/** 按钮状态：未开始=倒计时，进行中=合成，已结束=已结束 */
function statusTextOf(act) {
  if (now.value < act.real_start_time) return '倒计时'
  if (now.value > act.real_end_time) return '已结束'
  return '合成'
}

function showToast(text) {
  toast.value = text
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2000)
}

onMounted(async () => {
  const res = await getThemeInfo('1')
  if (res.code === 1) activities.value = res.data.play || []
  tickTimer = setInterval(() => (now.value = Date.now()), 1000)
})

onUnmounted(() => clearInterval(tickTimer))

function onActivity(act) {
  // 原站实测：点击活动卡片 → 合成材料/详情页 schemeDetails
  // play_id=活动id, classify=活动分类, grp=''
  router.push({
    path: '/pages/compound/schemeDetails',
    query: { play_id: act.id, classify: act.classify || 'regular', grp: '' },
  })
}
function onStatus(act) {
  if (statusTextOf(act) === '倒计时') showToast('活动未开始')
  else onActivity(act)
}
</script>

<style scoped>
/* ==== 以下样式值均取自原站合成中心页 DOM 实测；背景按用户要求改为浅色 ==== */
.cc-page {
  min-height: 100vh;
  background: var(--t-bg-f5f6f7);
  padding-bottom: 31px;
}

/* 导航栏：44px fixed，返回圆钮 34×34 bg#101010，标题白色居中 */
.cc-navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 20;
}

.nav-left {
  position: absolute;
  left: 0;
  top: 0;
  width: 60px;
  height: 44px;
  display: flex;
  align-items: center;
  padding-left: 13px;
  cursor: pointer;
}

.back-circle {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--t-bg-fff);
  display: flex;
  align-items: center;
  justify-content: center;
}

.nav-title {
  font-size: 16px;
  font-weight: 500;
  color: var(--t-fg-1a1a1a);
}

/* 列表：y59 = navbar 44 + 15，左右 16，卡片间距 12 */
.cc-list {
  padding: 59px 16px 0;
}

/* 卡片：358×140 白底圆角 8，左文右图两端对齐 */
.cc-card {
  width: 358px;
  height: 140px;
  background: var(--t-bg-fff);
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  overflow: hidden;
  margin-bottom: 12px;
  cursor: pointer;
}

/* 左侧文字区：212×140，padding 0 16px，纵向排布 */
.cc-card-left {
  width: 212px;
  height: 140px;
  padding: 0 16px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
}

.cc-name {
  margin-top: 10px;
  font-size: 15px;
  color: var(--t-fg-4a4a4a);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cc-time {
  margin-top: 2px;
  font-size: 12px;
  color: var(--t-fg-4a4a4a);
}

/* 状态按钮：104×37 圆角 16 bg#2A51EF 白字 14px/500 */
.cc-status {
  margin-top: 12px;
  width: 104px;
  height: 37px;
  border-radius: 16px;
  background: #2a51ef;
  color: var(--t-fg-fff);
  font-size: 14px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

/* 右图：140×140 圆角 8 */
.cc-img {
  width: 140px;
  height: 140px;
  border-radius: 8px;
  object-fit: cover;
  flex-shrink: 0;
}

.cc-empty {
  padding: 60px 0;
  text-align: center;
  color: var(--t-fg-c0c4cc);
  font-size: 13px;
}

.toast {
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 0, 0, 0.75);
  color: var(--t-fg-fff);
  font-size: 14px;
  padding: 10px 20px;
  border-radius: 8px;
  z-index: 99;
  max-width: 70%;
  text-align: center;
}
</style>
