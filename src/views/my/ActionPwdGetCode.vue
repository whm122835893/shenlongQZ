<template>
  <div class="gc-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">验证手机号</div>
    </div>

    <div class="gc-form">
      <div class="gc-input-box">
        <input class="gc-input" v-model="mobile" readonly />
      </div>
      <div class="gc-input-box">
        <input class="gc-input" v-model="code" placeholder="请输入验证码" />
        <div class="gc-send" @click="sendCode">{{ sending ? countdown + 's' : '发送验证码' }}</div>
      </div>
    </div>

    <div class="gc-bottom">
      <div class="gc-confirm-btn" @click="confirm">确认</div>
    </div>
    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const toast = ref('')
// 原站实测：手机号预填 17587881293
const mobile = ref('17587881293')
const code = ref('')
const sending = ref(false)
const countdown = ref(60)
function goBack() { router.back() }
function sendCode() {
  if (sending.value) return
  sending.value = true
  countdown.value = 60
  toast.value = '验证码已发送'
  const t = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) { clearInterval(t); sending.value = false }
  }, 1000)
  setTimeout(() => (toast.value = ''), 1500)
}
function confirm() {
  if (!code.value) { toast.value = '请输入验证码'; setTimeout(() => (toast.value = ''), 1500); return }
  toast.value = '验证成功'
  setTimeout(() => { toast.value = ''; router.push('/pages/my/actionPwd/setPwd') }, 1200)
}
</script>

<style scoped>
.gc-page { min-height: 100vh; background: var(--t-bg-fff); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 16px; font-weight: 600; color: var(--t-fg-000); }

/* 原站实测：容器 margin-top 197px（nav 44px 下方）→ 首框顶 y=241；左右 padding 40px → 框宽 310px */
.gc-form { padding: 197px 40px 0; display: flex; flex-direction: column; gap: 20px; }
/* 原站实测：外框 310×52、圆角 18px、边框 1px #1e1e1e、内边距 0 20px */
.gc-input-box { box-sizing: border-box; height: 52px; border: 1px solid #1e1e1e; border-radius: 18px; display: flex; align-items: center; padding: 0 20px; }
.gc-input { flex: 1; border: none; outline: none; font-size: 14px; color: var(--t-fg-333); background: transparent; }
.gc-input::placeholder { color: var(--t-fg-c8c8c8); }
.gc-send { font-size: 14px; color: var(--t-fg-555); flex-shrink: 0; }

/* 原站实测：确认按钮 x=12 w=366（左右留白12px）、底距24px → 顶 y=773 h=47 */
.gc-bottom { position: fixed; left: 0; right: 0; bottom: 0; padding: 10px 12px 24px; background: var(--t-bg-fff); }
.gc-confirm-btn { height: 47px; background: #fbc72b; color: var(--t-fg-000); font-size: 15px; font-weight: 600; border-radius: 10px; display: flex; align-items: center; justify-content: center; }
.toast { position: fixed; left: 50%; bottom: 120px; transform: translateX(-50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); font-size: 13px; padding: 8px 16px; border-radius: 6px; z-index: 99; }
</style>
