<template>
  <div class="login-page">
    <!-- 顶部右侧注册入口 -->
    <div class="top-bar">
      <span class="register-link" @click="onRegister">注册</span>
    </div>

    <!-- Logo + 标语 -->
    <div class="brand">
      <img class="logo" :src="loginLogo" alt="彪子文创" />
      <h1 class="title">欢迎来到彪子文创</h1>
      <p class="subtitle">请使用您的密码进行登录</p>
    </div>

    <!-- 表单 -->
    <div class="form">
      <div class="field">
        <input
          v-model.trim="form.account"
          class="field-input"
          type="number"
          placeholder="请输入本人实名认证的手机号"
          placeholder-class="ph"
          @input="accountInput"
        />
      </div>

      <div class="field">
        <input
          v-model.trim="form.password"
          class="field-input"
          :type="showPwd ? 'text' : 'password'"
          placeholder="密码"
        />
        <img
          class="eye"
          :src="eyeClose"
          alt="切换密码可见"
          @click="showPwd = !showPwd"
        />
      </div>

      <div class="forget-row" @click="onForget">忘记密码?</div>

      <button class="login-btn" :class="{ disabled: !canSubmit }" @click="onLogin">
        登录
      </button>

      <div class="captcha-login" @click="onCaptchaLogin">验证码登录</div>

      <div class="agreement" @click.stop="agree = !agree">
        <span class="checkbox" :class="{ checked: agree }">
          <svg v-if="agree" viewBox="0 0 16 16" width="10" height="10">
            <path
              d="M2.5 8.5 L6.5 12 L13.5 4"
              stroke="#fff"
              stroke-width="2.4"
              fill="none"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>
        <span class="agreement-text" @click.stop>
          我已阅读并同意
          <span class="link" @click="onAgreement('用户协议')">《用户协议》</span>
          <span class="link" @click="onAgreement('隐私政策')">《隐私政策》</span>
        </span>
      </div>
    </div>

    <!-- Toast -->
    <transition name="fade">
      <div v-if="toast.show" class="toast">{{ toast.text }}</div>
    </transition>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/user'
import loginLogo from '@/assets/images/login_logo.png'
import eyeClose from '@/assets/images/eye_close.png'

const router = useRouter()
const userStore = useUserStore()

const form = reactive({ account: '17587881293', password: 'whm981004' })
const agree = ref(true)
const showPwd = ref(false)
const loading = ref(false)
const toast = reactive({ show: false, text: '' })

const canSubmit = computed(() => form.account.length > 0 && form.password.length > 0)

let toastTimer = null
function showToast(text) {
  toast.text = text
  toast.show = true
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.show = false), 2000)
}

// type=number 的输入框过滤非法字符
function accountInput(e) {
  form.account = e.target.value.replace(/\D/g, '').slice(0, 11)
}

function onRegister() {
  router.push('/pages/login/register')
}
function onForget() {
  router.push('/pages/login/forgetPwd')
}
function onCaptchaLogin() {
  router.push('/pages/login/captchaLogin')
}
// 协议正文已本地化到 public/agreement/，这里只传本地 key（不依赖原站）
function onAgreement(name) {
  if (name === '用户协议') {
    router.push({ path: '/pages/webview/webview', query: { url: 'usageterms', name: '用户协议' } })
  } else {
    router.push({ path: '/pages/webview/webview', query: { url: 'agreement', name: '隐私保护协议' } })
  }
}

async function onLogin() {
  if (loading.value) return
  if (!form.account) return showToast('请输入手机号')
  if (form.account.length !== 11) return showToast('请输入正确的手机号')
  if (!form.password) return showToast('请输入密码')
  if (!agree.value) return showToast('请阅读并同意用户协议和隐私政策')

  loading.value = true
  try {
    await userStore.login(form.account, form.password)
    showToast('登录成功')
    setTimeout(() => router.push('/pages/index/index'), 600)
  } catch (e) {
    showToast(e.message || '登录失败')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
/* ==== 以下样式值均取自原站实测（DOM + 截图取色） ==== */

.login-page {
  min-height: 100vh;
  background: var(--t-bg-fff);
  display: flex;
  flex-direction: column;
  padding: 0 30px;
}

.top-bar {
  display: flex;
  justify-content: flex-end;
  /* 真机状态栏安全区留白，防止「注册」入口被压 */
  padding: calc(18px + env(safe-area-inset-top)) 0 0;
  margin: 0 -30px;
  padding-right: 15px;
}

.register-link {
  font-size: 15px;
  color: var(--t-fg-1a1a1a);
  padding: 6px 4px;
}

.brand {
  margin-top: 12px;
}

.logo {
  width: auto;
  height: 110px;
  object-fit: contain;
  margin-left: 8px;
}

.title {
  margin-top: 26px;
  font-size: 26px;
  font-weight: 700;
  color: var(--t-fg-1a1a1a);
  letter-spacing: 0.5px;
}

.subtitle {
  margin-top: 10px;
  font-size: 14px;
  color: var(--t-fg-9a9a9a);
}

.form {
  margin-top: 22px;
}

.field {
  display: flex;
  align-items: center;
  border-bottom: 1px solid var(--t-bd-ececec);
  padding: 8px 0;
}

.field-input {
  flex: 1;
  height: 39px;
  font-size: 16px;
  color: var(--t-fg-161616);
  caret-color: #ffc833;
}

.field-input::placeholder {
  color: var(--t-fg-c0c4cc);
  font-size: 16px;
}

.eye {
  width: 22px;
  height: 22px;
  object-fit: contain;
  padding: 4px;
  cursor: pointer;
}

.forget-row {
  text-align: right;
  font-size: 13px;
  color: var(--t-fg-333);
  padding: 14px 2px 0;
  cursor: pointer;
}

.login-btn {
  margin-top: 40px;
  width: 100%;
  height: 48px;
  border-radius: 24px;
  background: #ffc833;
  font-size: 17px;
  font-weight: 600;
  color: var(--t-fg-1a1a1a);
}

.login-btn.disabled {
  opacity: 1;
}

.captcha-login {
  margin-top: 22px;
  text-align: center;
  font-size: 14px;
  color: var(--t-fg-1a1a1a);
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;
}

.agreement {
  margin-top: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.checkbox {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 1px solid var(--t-bd-d9d9d9);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  cursor: pointer;
}

.checkbox.checked {
  background: #ffc833;
  border-color: #ffc833;
}

.agreement-text {
  font-size: 12px;
  color: var(--t-fg-666);
}

.link {
  color: #e6a000;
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

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
