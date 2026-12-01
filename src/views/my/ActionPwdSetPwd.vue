<template>
  <div class="sp-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
    </div>

    <div class="sp-body">
      <img class="sp-logo" src="@/assets/images/login/login_logo.png" alt="logo" />
      <div class="sp-title">设置操作密码</div>
      <div class="sp-subtitle">请设置6位数字操作密码</div>

      <div class="sp-form">
        <div class="sp-row"><input class="sp-input" type="password" v-model="pwd1" placeholder="请输入6位数字" /></div>
        <div class="sp-row"><input class="sp-input" type="password" v-model="pwd2" placeholder="请再次输入操作密码" /></div>
        <div class="sp-row"><input class="sp-input" type="tel" v-model="mobile" placeholder="请输入本人实名认证的手机号" /></div>
        <div class="sp-row sp-row-code">
          <input class="sp-input" v-model="code" placeholder="验证码" />
          <div class="sp-get-code" @click="getCode">{{ sending ? countdown + 's' : '获取验证码' }}</div>
        </div>
      </div>

      <div class="sp-confirm-btn" @click="confirm">确认</div>
    </div>
    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const toast = ref('')
const pwd1 = ref('')
const pwd2 = ref('')
const mobile = ref('')
const code = ref('')
const sending = ref(false)
const countdown = ref(60)
function goBack() { router.back() }
function getCode() {
  if (sending.value) return
  sending.value = true
  countdown.value = 60
  toast.value = '验证码已发送'
  const t = setInterval(() => { countdown.value--; if (countdown.value <= 0) { clearInterval(t); sending.value = false } }, 1000)
  setTimeout(() => (toast.value = ''), 1500)
}
function confirm() {
  if (pwd1.value.length !== 6) { toast.value = '请输入6位数字密码'; setTimeout(() => (toast.value = ''), 1500); return }
  if (pwd1.value !== pwd2.value) { toast.value = '两次密码不一致'; setTimeout(() => (toast.value = ''), 1500); return }
  toast.value = '设置成功'
  setTimeout(() => { toast.value = ''; router.back() }, 1200)
}
</script>

<style scoped>
.sp-page { min-height: 100vh; background: var(--t-bg-fff); }
.nav-bar { height: 44px; display: flex; align-items: center; }
.nav-back { position: absolute; left: 16px; top: 0; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }

.sp-body { padding: 20px 24px 0; }
.sp-logo { width: 104px; height: 104px; object-fit: contain; display: block; }
.sp-title { font-size: 24px; font-weight: 600; color: var(--t-fg-000); margin-top: 35px; line-height: 26px; }
.sp-subtitle { font-size: 12px; color: var(--t-fg-999); margin-top: 13px; }
.sp-form { margin-top: 34px; }
.sp-row { display: flex; align-items: center; min-height: 62px; border-bottom: 1px solid var(--t-bd-eee); }
.sp-input { flex: 1; border: none; outline: none; font-size: 16px; color: var(--t-fg-333); background: transparent; }
.sp-input::placeholder { color: var(--t-fg-c8c8c8); }
.sp-get-code { font-size: 14px; color: var(--t-fg-333); flex-shrink: 0; }
.sp-confirm-btn { margin-top: 30px; height: 49px; background: #ffc107; color: var(--t-fg-fff); font-size: 16px; font-weight: 500; border-radius: 24px; display: flex; align-items: center; justify-content: center; }
.toast { position: fixed; left: 50%; bottom: 120px; transform: translateX(-50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); font-size: 13px; padding: 8px 16px; border-radius: 6px; z-index: 99; }
</style>
