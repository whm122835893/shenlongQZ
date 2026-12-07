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
      <div class="nav-title">活动中心</div>
    </div>

    <!-- 三分类 tab（对齐塞波岛活动中心：合成活动/分解活动/置换活动，选中黑体+黄色下划线） -->
    <div class="cc-tabs">
      <div
        v-for="t in TABS"
        :key="t.classify"
        class="cc-tab"
        :class="{ active: activeTab === t.classify }"
        @click="activeTab = t.classify"
      >
        {{ t.name }}
      </div>
    </div>

    <!-- 活动卡片列表（对齐塞波岛：浅灰底 + 白卡 + 左图右文 + 右下状态胶囊） -->
    <div class="cc-list">
      <div
        v-for="act in filteredActivities"
        :key="act.id"
        class="cc-card"
        @click="onActivity(act)"
      >
        <img class="cc-img" :src="act.image" :alt="act.title" />
        <div class="cc-card-info">
          <div class="cc-name">{{ act.title }}</div>
          <div class="cc-time">{{ timeRangeOf(act) }}</div>
          <div class="cc-pill-row">
            <span class="cc-pill" :class="{ off: !isActive(act) }">{{ statusTextOf(act) }}</span>
          </div>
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

/** 三分类 tab（对齐塞波岛活动中心） */
const TABS = [
  { name: '合成活动', classify: 'regular' },
  { name: '分解活动', classify: 'decompose' },
  { name: '置换活动', classify: 'exchange' },
]
const activeTab = ref('regular')

/** 原站合成中心时间格式：MM/DD HH:mm - MM/DD HH:mm */
function fmt(md) {
  const d = new Date(md)
  const p = (n) => String(n).padStart(2, '0')
  return `${p(d.getMonth() + 1)}/${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
}
function timeRangeOf(act) {
  return `${fmt(act.real_start_time)} - ${fmt(act.real_end_time)}`
}

/** 状态文案：胶囊短文案（进行中黄底 / 未开始·已结束灰底） */
function statusTextOf(act) {
  if (now.value < act.real_start_time) return '未开始'
  if (now.value > act.real_end_time) return '已结束'
  return '进行中'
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

const filteredActivities = computed(() =>
  activities.value.filter((a) => (a.classify || 'regular') === activeTab.value)
)

function onActivity(act) {
  // 合成活动走原站实测流程 → schemeDetails；分解/置换为演示占位
  if ((act.classify || 'regular') !== 'regular') {
    showToast('该活动类型暂未开放，敬请期待')
    return
  }
  // play_id=活动id, classify=活动分类, grp=''
  router.push({
    path: '/pages/compound/schemeDetails',
    query: { play_id: act.id, classify: act.classify || 'regular', grp: '' },
  })
}
</script>

<style scoped>
/* ==== 版式对齐塞波岛 colorfulMix；配色保留本站：白底灰卡 ==== */
.cc-page {
  min-height: 100vh;
  background: #f7f8fa;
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

/* 列表：navbar 44 + tabs 44 = 88 起，左右 16 */
.cc-list {
  padding: 96px 16px 0;
}

/* 三分类 tab：白底 44px，选中黑体 15px + 底部 3px 黄条（对齐塞波岛） */
.cc-tabs {
  position: fixed;
  top: 44px;
  left: 0;
  right: 0;
  height: 44px;
  background: var(--t-bg-fff);
  display: flex;
  z-index: 19;
}

.cc-tab {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  color: #999;
  cursor: pointer;
  position: relative;
}

.cc-tab.active {
  font-weight: 700;
  color: var(--t-fg-1a1a1a);
}

.cc-tab.active::after {
  content: '';
  position: absolute;
  bottom: 4px;
  left: 50%;
  transform: translateX(-50%);
  width: 24px;
  height: 3px;
  border-radius: 2px;
  background: #ffc833;
}

/* 卡片：白卡圆角 12 浅描边，左图 88×88 圆角 8 + 右侧标题/时间/状态胶囊 */
.cc-card {
  background: var(--t-bg-fff);
  border: 1px solid #f0f0f0;
  border-radius: 12px;
  padding: 12px;
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
  cursor: pointer;
}

.cc-img {
  width: 88px;
  height: 88px;
  border-radius: 8px;
  background: var(--t-bg-f8f8f8);
  object-fit: cover;
  flex-shrink: 0;
}

.cc-card-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.cc-name {
  font-size: 15px;
  font-weight: 700;
  color: var(--t-fg-161616);
  line-height: 1.4;
}

.cc-time {
  margin-top: 6px;
  font-size: 12px;
  color: #999;
  line-height: 1.5;
}

/* 状态胶囊：进行中黄底白字加粗 / 未开始·已结束浅灰底灰字 */
.cc-pill-row {
  margin-top: auto;
  display: flex;
  justify-content: flex-end;
}

.cc-pill {
  font-size: 12px;
  font-weight: 700;
  color: var(--t-fg-fff);
  background: #ffc833;
  border-radius: 6px;
  padding: 5px 12px;
}

.cc-pill.off {
  color: #999;
  background: #f2f2f2;
  font-weight: 400;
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
