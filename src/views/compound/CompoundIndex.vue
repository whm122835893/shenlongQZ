<template>
  <div class="ci-page">
    <!-- 合成活动列表（原站实测：compound-list plr-16 pt-15，白底灰卡） -->
    <div class="ci-list">
      <div
        v-for="act in activities"
        :key="act.id"
        class="ci-card"
        @click="onCard(act)"
      >
        <div class="ci-body">
          <img class="ci-img" :src="act.image" :alt="act.title" />
          <div class="ci-info">
            <div class="ci-title">{{ act.title }}</div>
            <div class="ci-time">{{ timeRangeOf(act) }}</div>
          </div>
        </div>
        <div class="ci-divider"></div>
        <div class="ci-footer">
          <span class="ci-status">{{ statusTextOf(act) }}</span>
          <svg class="ci-arrow" viewBox="0 0 14 14" width="14" height="14">
            <path d="M5 2.5 L9.5 7 L5 11.5" fill="none" stroke="#cccccc" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
      </div>

      <div v-if="!activities.length" class="ci-empty">目前没有任何数据</div>
    </div>

    <div class="bottom-space"></div>
    <TabBar active="合成" @switch="onTabSwitch" />

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { usePullRefresh } from '@/composables/usePullRefresh'
import TabBar from '@/components/CompoundTabBar.vue'
import { getThemeInfo } from '@/api'

const router = useRouter()
const activities = ref([])
const toast = ref('')
let toastTimer = null

/** 原站合成主页时间格式：YYYY-MM-DD HH:mm:ss - YYYY-MM-DD HH:mm:ss */
function timeRangeOf(act) {
  const p = (n) => String(n).padStart(2, '0')
  const fmt = (md) => {
    const d = new Date(md)
    return (
      `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ` +
      `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
    )
  }
  return `${fmt(act.real_start_time)} - ${fmt(act.real_end_time)}`
}

/** 左下状态文案（原站实测倒计时态为灰色"活动倒计时"） */
function statusTextOf(act) {
  const now = Date.now()
  if (now < act.real_start_time) return '活动倒计时'
  if (now > act.real_end_time) return '活动已结束'
  return '合成进行中'
}

function showToast(text) {
  toast.value = text
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2000)
}

async function loadActivities() {
  const res = await getThemeInfo('1')
  if (res.code === 1) activities.value = res.data.play || []
}

onMounted(loadActivities)

// 下拉刷新（原站 mescroll：合成页可下拉重新加载）
usePullRefresh(loadActivities)

onUnmounted(() => clearTimeout(toastTimer))

function onCard(act) {
  router.push({ path: '/pages/compound/compound', query: { thm: '1' } })
}
function onTabSwitch(item) {
  if (item.path === '/pages/compound/index') return
  // 已实现页面真实跳转；其余 tab 待实现
  if (['/pages/index/index', '/pages/market/market', '/pages/assets/assets', '/pages/my/my'].includes(item.path)) {
    router.push({ path: item.path })
    return
  }
  showToast(`「${item.name}」页将在后续页面任务中实现`)
}
</script>

<style scoped>
/* ==== 以下样式值均取自原站合成主页 DOM 实测 ==== */
.ci-page {
  min-height: 100vh;
  background: var(--t-bg-fff);
}

/* 列表：padding 15px 16px 20px */
.ci-list {
  padding: 15px 16px 20px;
}

/* 卡片：358 宽，bg#F8F8F8 圆角 8，间距 12 */
.ci-card {
  width: 358px;
  background: var(--t-bg-f8f8f8);
  border-radius: 8px;
  margin-bottom: 12px;
  overflow: hidden;
  cursor: pointer;
}

/* 卡体：padding 12，左图右文 */
.ci-body {
  display: flex;
  padding: 12px;
}

.ci-img {
  width: 83px;
  height: 83px;
  border-radius: 6px;
  background: #000;
  object-fit: cover;
  flex-shrink: 0;
}

/* 文字区：标题在上、时间贴底（space-between） */
.ci-info {
  flex: 1;
  margin-left: 12px;
  height: 83px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.ci-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--t-fg-161616);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ci-time {
  font-size: 11px;
  color: #a4a4a4;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 分割线：#EDEDED，左右缩进 12 */
.ci-divider {
  height: 1px;
  background: #ededed;
  margin: 0 12px;
}

/* 底部：padding 10px 12px，左状态右箭头 */
.ci-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
}

.ci-status {
  font-size: 12px;
  font-weight: 500;
  color: #a4a4a4;
}

.ci-arrow {
  flex-shrink: 0;
}

.ci-empty {
  padding: 60px 0;
  text-align: center;
  color: var(--t-fg-c0c4cc);
  font-size: 13px;
}

.bottom-space {
  height: 60px;
}

.toast {
  position: fixed;
  left: 50%;
  bottom: 120px;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.75);
  color: var(--t-fg-fff);
  font-size: 14px;
  padding: 10px 18px;
  border-radius: 8px;
  max-width: 80%;
  text-align: center;
  z-index: 999;
}
</style>
