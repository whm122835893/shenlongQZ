<template>
  <div class="sg-page">
    <!-- 顶部导航 -->
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">签到</div>
    </div>

    <!-- 顶部主视觉 -->
    <div class="sg-hero">
      <img class="sg-hero-img" src="@/assets/images/sign/hero.png" alt="签到" />
    </div>

    <!-- 签到卡片 -->
    <div class="sg-card sg-sign-card">
      <div class="streak">已连续签到 <b>{{ signedDays }}</b> 天</div>
      <div class="sg-grid">
        <div
          v-for="(d, i) in days"
          :key="i"
          class="sg-cell"
          :class="{ signed: d.signed, today: d.today }"
        >
          <span class="sg-cell-ico">
            <svg v-if="d.signed" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
              <rect x="3" y="4" width="18" height="17" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/>
              <path d="M3 9h18" stroke="currentColor" stroke-width="1.8"/>
              <path d="M8 14.5l2.6 2.6L16.5 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <svg v-else viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
              <rect x="3" y="4" width="18" height="17" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/>
              <path d="M3 9h18" stroke="currentColor" stroke-width="1.8"/>
              <path d="M7 3v3M17 3v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
            </svg>
          </span>
          <span class="sg-cell-date">{{ d.label }}</span>
        </div>
      </div>
      <div class="sign-btn" :class="{ disabled: hasSigned }" @click="sign">
        {{ hasSigned ? '今日已签到' : '立即签到' }}
      </div>
    </div>

    <!-- 领取藏品 -->
    <div class="sg-card reward-card">
      <div class="reward-card-title">领取藏品</div>
      <div class="reward-row">
        <img class="reward-thumb" src="@/assets/images/sign/reward.png" alt="藏品" />
        <div class="reward-name">《辰龙》 x1</div>
        <div class="reward-btn" :class="{ can: canReceive }" @click="receive">
          {{ canReceive ? (received ? '已领取' : '立即领取') : '暂未满足' }}
        </div>
      </div>
    </div>

    <!-- 活动说明 -->
    <div class="sg-card rule-card">
      <div class="rule-title">活动说明</div>
      <div class="rule-head">
        <span class="rule-head-ico">
          <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
            <path d="M5 3h11l3 3v15H5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M8 9h8M8 13h8M8 17h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
        </span>
        活动规则
      </div>
      <div class="rule-body">
        <p>1. 活动期间完成签到可累计连续天数，断签将重新计算；</p>
        <p>2. 满足签到条件的用户，可点击立即领取，领取您的签到好礼，请在活动期间内及时参与。</p>
      </div>
    </div>

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const toast = ref('')

// 签到状态本地持久化（原站实测：连续签到、今日已签到、满7天领藏品）
const SIGN_KEY = 'sign_state'
const RECEIVE_KEY = 'sign_received'
const BASE_DAYS = 3 // 复刻原站实测状态：前3天已签、今日待签（签后即为连续4天）
const todayKey = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
function loadSign() {
  try {
    const s = JSON.parse(localStorage.getItem(SIGN_KEY) || 'null')
    if (!s) return { date: '', days: BASE_DAYS }
    if (s.date === todayKey()) return s
    return { date: '', days: Number(s.days || BASE_DAYS) }
  } catch { return { date: '', days: BASE_DAYS } }
}
const signState = ref(loadSign())
const hasSigned = ref(signState.value.date === todayKey())
const signedDays = ref(Number(signState.value.days || BASE_DAYS))
const received = ref(localStorage.getItem(RECEIVE_KEY) === todayKey())

const canReceive = computed(() => signedDays.value >= 7)

// 7个格子：以今天为第4格，前3天 + 今天 + 后3天
const fmt = (d) => `${d.getMonth() + 1}月${d.getDate()}日`
const signedCount = computed(() => Math.min(signedDays.value, 7))
const days = computed(() => {
  const today = new Date()
  const arr = []
  for (let i = -3; i <= 3; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    const idx = i + 3
    arr.push({ label: fmt(d), signed: idx < signedCount.value, today: idx === 3 })
  }
  return arr
})

function showToast(msg) {
  toast.value = msg
  setTimeout(() => (toast.value = ''), 1500)
}
function goBack() { router.back() }
function sign() {
  if (hasSigned.value) return
  signedDays.value = Number(signedDays.value || 0) + 1
  hasSigned.value = true
  signState.value = { date: todayKey(), days: signedDays.value }
  localStorage.setItem(SIGN_KEY, JSON.stringify(signState.value))
  showToast('签到成功')
}
function receive() {
  if (!canReceive.value) return
  if (received.value) return
  received.value = true
  localStorage.setItem(RECEIVE_KEY, todayKey())
  showToast('领取成功')
}
</script>

<style scoped>
.sg-page {
  min-height: 100vh;
  background: #faf8f4;
  padding-bottom: 30px;
  color: #222;
}
/* 导航 */
.nav-bar { position: relative; z-index: 5; height: 44px; display: flex; align-items: center; justify-content: center; }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 17px; font-weight: 700; color: #111; }
/* 顶部主视觉 */
.sg-hero {
  position: relative;
  margin-top: -44px;
  padding-top: 44px;
  height: 340px;
  background: linear-gradient(180deg, #fffdf7 0%, #f8f1e2 55%, #faf8f4 100%);
  overflow: hidden;
}
.sg-hero::after {
  content: '';
  position: absolute;
  right: -30px;
  top: 40px;
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255,255,255,.9), rgba(255,255,255,0) 70%);
}
.sg-hero-img { position: relative; z-index: 1; display: block; width: 100%; height: 100%; object-fit: cover; object-position: center top; }
/* 通用白卡 */
.sg-card {
  margin: 0 13px 12px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(180, 150, 90, .07);
}
/* 签到卡：上移与主视觉重叠 */
.sg-sign-card { position: relative; margin-top: -34px; padding: 16px 14px 18px; z-index: 2; }
.streak { font-size: 14px; color: #333; padding: 2px 2px 14px; }
.streak b { font-size: 19px; color: #f2a623; font-weight: 700; margin: 0 2px; }
/* 7天格子 3+3+1 */
.sg-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.sg-cell {
  height: 38px;
  border-radius: 20px;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  color: #b5b5b5;
  font-size: 12px;
}
.sg-cell-ico { display: inline-flex; align-items: center; }
.sg-cell.signed {
  background: linear-gradient(90deg, #fff8e6, #ffedc2);
  border: 1px solid #ffd980;
  color: #e6a000;
  font-weight: 600;
}
/* 签到按钮 */
.sign-btn {
  margin-top: 20px;
  height: 47px;
  border-radius: 24px;
  background: linear-gradient(90deg, #ffd75e, #f7b731);
  color: #fff;
  font-size: 18px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 16px rgba(247, 183, 49, .35);
}
.sign-btn.disabled {
  background: linear-gradient(90deg, #ffe9a8, #ffd97a);
  box-shadow: none;
  cursor: default;
}
/* 领取藏品 */
.reward-card { padding: 16px 14px; }
.reward-card-title, .rule-title { font-size: 15px; font-weight: 700; color: #222; }
.reward-row { display: flex; align-items: center; margin-top: 14px; }
.reward-thumb { width: 52px; height: 52px; border-radius: 8px; object-fit: cover; background: #f2f2f2; }
.reward-name { flex: 1; margin-left: 10px; font-size: 13px; color: #333; }
.reward-btn {
  min-width: 78px;
  height: 30px;
  padding: 0 12px;
  border-radius: 16px;
  background: #f0f0f0;
  color: #b5b5b5;
  font-size: 13px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}
.reward-btn.can { background: linear-gradient(90deg, #ffd75e, #f7b731); color: #fff; }
/* 活动说明 */
.rule-card { padding: 16px 14px 18px; }
.rule-head { display: flex; align-items: center; gap: 6px; margin-top: 14px; font-size: 14px; font-weight: 600; color: #333; }
.rule-head-ico {
  width: 18px;
  height: 18px;
  border-radius: 5px;
  background: linear-gradient(135deg, #ffd75e, #f7b731);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.rule-body { margin-top: 8px; padding-left: 24px; }
.rule-body p { margin: 4px 0; font-size: 12px; line-height: 1.7; color: #999; }
/* toast */
.toast {
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 0, 0, .75);
  color: #fff;
  font-size: 14px;
  padding: 10px 20px;
  border-radius: 8px;
  z-index: 99;
}
</style>
