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

    <!-- 活动卡片列表（对齐塞波岛 colorfulMix 版式：左图右文 + 底部状态条，颜色保留本站） -->
    <div class="cc-list">
      <div
        v-for="act in activities"
        :key="act.id"
        class="cc-card"
        @click="onActivity(act)"
      >
        <div class="cc-card-body">
          <img class="cc-img" :src="act.image" :alt="act.title" />
          <div class="cc-card-info">
            <div class="cc-name">{{ act.title }}</div>
            <div class="cc-time">{{ timeRangeOf(act) }}</div>
          </div>
        </div>
        <div class="cc-strip" @click.stop="onStatus(act)">
          <span class="cc-status" :class="{ off: !isActive(act) }">{{ statusTextOf(act) }}</span>
          <svg class="cc-arrow" viewBox="0 0 14 14" width="14" height="14">
            <path d="M5 2.5 L9.5 7 L5 11.5" fill="none" stroke="#cccccc" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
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

/** 状态文案与列表页统一：未开始=活动倒计时，进行中=活动进行中 · 参与合成，已结束=活动已结束 */
function statusTextOf(act) {
  if (now.value < act.real_start_time) return '活动倒计时'
  if (now.value > act.real_end_time) return '活动已结束'
  return '活动进行中 · 参与合成'
}
function isActive(act) {
  return now.value >= act.real_start_time && now.value <= act.real_end_time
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
/* ==== 版式对齐塞波岛 colorfulMix；配色保留本站：白底灰卡 ==== */
.cc-page {
  min-height: 100vh;
  background: var(--t-bg-fff);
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

/* 列表：y59 = navbar 44 + 15，左右 16，卡片间距 10（对齐塞波岛 gap 10） */
.cc-list {
  padding: 59px 16px 0;
}

/* 卡片：灰底（与合成列表页统一 #F8F8F8），圆角 8，上下两段 */
.cc-card {
  background: var(--t-bg-f8f8f8);
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 10px;
  cursor: pointer;
}

/* 上段：左图 62×62（圆角 6）+ 右侧标题/时间，padding 12 */
.cc-card-body {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
}

.cc-img {
  width: 62px;
  height: 62px;
  border-radius: 6px;
  background: var(--t-bg-fff);
  object-fit: cover;
  flex-shrink: 0;
}

.cc-card-info {
  flex: 1;
  min-width: 0;
}

.cc-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--t-fg-161616);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cc-time {
  margin-top: 6px;
  font-size: 12px;
  color: #a4a4a4;
}

/* 底部状态条：37px，上分隔线（与列表页统一 #ededed）+ 状态文字 + 右箭头 */
.cc-strip {
  height: 37px;
  box-sizing: border-box;
  border-top: 1px solid #ededed;
  padding: 0 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

[data-theme="dark"] .cc-strip {
  border-top-color: rgba(255, 255, 255, 0.08);
}

/* 状态文字：进行中用本站黄 #FBC72B；未开始/已结束灰（与列表页统一 #a4a4a4） */
.cc-status {
  font-size: 13px;
  font-weight: 600;
  color: #fbc72b;
}

.cc-status.off {
  color: #a4a4a4;
  font-weight: 400;
}

.cc-arrow {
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
