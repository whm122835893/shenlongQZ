<template>
  <div class="sg-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">签到中心</div>
    </div>

    <div class="sg-days-card">
      <div class="sg-days-label">您已连续签到</div>
      <div class="sg-days-num">{{ signedDays }}<span class="sg-days-unit">天</span></div>
    </div>
    <div class="sg-cal-title">签到日历</div>

    <div class="sg-calendar">
      <div class="sg-cal-head"><span class="sg-arrow" @click="prevMonth">‹</span><span class="sg-ym">2026 / 11</span><span class="sg-arrow" @click="nextMonth">›</span></div>
      <div class="sg-week">
        <span v-for="w in weeks" :key="w">{{ w }}</span>
      </div>
      <div class="sg-days">
        <span
          v-for="(d, i) in days"
          :key="i"
          class="sg-day"
          :class="{ today: d.today, muted: d.muted, signed: d.today && hasSigned }"
        >{{ d.label }}<em v-if="d.today" class="sg-day-tag">{{ hasSigned ? '签到' : 'today' }}</em></span>
      </div>
    </div>

    <div class="sg-bottom">
      <div class="sg-btn" :class="{ disabled: hasSigned }" @click="sign">
        {{ hasSigned ? '今日已签到' : '立即签到' }}
      </div>
    </div>
    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const toast = ref('')
const weeks = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

// 签到状态本地持久化：原站实测签到后 0→1 天、按钮变"今日已签到"、日历显示"签到"
const SIGN_KEY = 'sign_state'
const todayKey = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
function loadSign() {
  try {
    const s = JSON.parse(localStorage.getItem(SIGN_KEY) || 'null')
    if (!s) return { date: '', days: 0 }
    // 非今天签到：若是昨天则天数保留（连续），否则归零
    if (s.date === todayKey()) return s
    const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1)
    const yKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`
    return { date: '', days: s.date === yKey ? Number(s.days || 0) : 0 }
  } catch { return { date: '', days: 0 } }
}
const signState = ref(loadSign())
const hasSigned = ref(signState.value.date === todayKey())
const signedDays = ref(Number(signState.value.days || 0))
// 原站实测：2026/11，1号是周日；today=29号；后6格为下月灰色
const days = ref([])
function buildDays() {
  const arr = []
  for (let i = 1; i <= 30; i++) arr.push({ label: String(i), today: i === 29, muted: false })
  for (let i = 1; i <= 12; i++) arr.push({ label: String(i), today: false, muted: true })
  days.value = arr
}
buildDays()
function goBack() { router.back() }
function prevMonth() {}
function nextMonth() {}
function sign() {
  if (hasSigned.value) return
  // 连续天数：同一天不重复累加；跨天时在原有基础上 +1
  signedDays.value = Number(signedDays.value || 0) + 1
  hasSigned.value = true
  signState.value = { date: todayKey(), days: signedDays.value }
  localStorage.setItem(SIGN_KEY, JSON.stringify(signState.value))
  toast.value = '签到成功'
  setTimeout(() => (toast.value = ''), 1500)
}
</script>

<style scoped>
.sg-page { min-height: 100vh; background: var(--t-bg-fff); padding-bottom: 80px; }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 17px; font-weight: 700; color: var(--t-fg-000); }
/* 原站实测：连续签到卡 x=13 y≈52、浅灰底圆角 */
.sg-days-card { margin: 8px 13px 0; background: var(--t-bg-f7f7f7); border-radius: 12px; padding: 14px 16px; }
.sg-days-label { font-size: 13px; color: var(--t-fg-999); }
.sg-days-num { font-size: 32px; font-weight: 700; color: var(--t-fg-000); margin-top: 4px; }
.sg-days-unit { font-size: 13px; font-weight: 400; color: var(--t-fg-333); margin-left: 4px; }
.sg-cal-title { font-size: 17px; color: var(--t-fg-000); font-weight: 600; margin: 18px 16px 10px; }
.sg-calendar { margin: 0 13px; background: var(--t-bg-f7f7f7); border-radius: 12px; padding: 14px 10px; }
.sg-cal-head { display: flex; align-items: center; justify-content: center; gap: 24px; }
.sg-arrow { font-size: 20px; color: var(--t-fg-333); }
.sg-ym { font-size: 15px; font-weight: 600; color: var(--t-fg-000); }
.sg-week { display: grid; grid-template-columns: repeat(7, 1fr); margin-top: 14px; }
.sg-week span { text-align: center; font-size: 12px; color: var(--t-fg-999); }
.sg-days { display: grid; grid-template-columns: repeat(7, 1fr); row-gap: 20px; margin-top: 14px; }
.sg-day { position: relative; text-align: center; font-size: 14px; color: var(--t-fg-333); }
.sg-day.today { color: #e6a800; }
.sg-day-tag { display: block; font-style: normal; font-size: 9px; color: #e6a800; }
/* 原站实测：签到后 today 格右上角出现小圆点 */
.sg-day.signed::before { content: ''; position: absolute; top: 0; right: 50%; margin-right: -13px; width: 5px; height: 5px; border-radius: 50%; background: #e6a800; }
.sg-day.muted { color: #ccc; }
.sg-bottom { position: fixed; left: 0; right: 0; bottom: 0; padding: 10px 16px 24px; background: var(--t-bg-fff); }
.sg-btn { height: 47px; background: #fbc72b; color: var(--t-fg-000); font-size: 15px; font-weight: 600; border-radius: 24px; display: flex; align-items: center; justify-content: center; }
.sg-btn.disabled { background: #e8e8e8; color: #b0b0b0; }
.toast { position: fixed; left: 50%; top: 50%; transform: translate(-50%,-50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); font-size: 14px; padding: 10px 20px; border-radius: 8px; z-index: 99; }
</style>
