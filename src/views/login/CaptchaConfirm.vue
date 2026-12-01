<template>
  <div class="cc-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
    </div>
    <div class="cc-brand">
      <img class="cc-logo" src="@/assets/images/logo/logo.png" alt="" />
    </div>
    <div class="cc-body">
      <div class="cc-title">输入短信验证码</div>
      <div class="cc-sub">验证码已发送至</div>
      <div class="cc-cells">
        <input v-for="i in 6" :key="i" class="cc-cell" type="tel" maxlength="1" inputmode="numeric" />
      </div>
      <div class="cc-resend" @click="resend">重新发送</div>
      <div class="cc-primary" @click="login">立即登录</div>
      <div class="cc-link" @click="goPwdLogin">密码登录</div>
      <div class="cc-agree">
        <span class="cc-checkbox on"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#fff" stroke-width="3"><path d="M4 12l5 5L20 6"/></svg></span>
        <span class="cc-agree-text">我已阅读《用户协议》和《隐私政策》</span>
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
function showToast(m) { toast.value = m; setTimeout(() => (toast.value = ''), 1200) }
function goBack() { router.back() }
function resend() { showToast('验证码已重新发送') }
function login() { router.push('/pages/index/index') }
function goPwdLogin() { router.push('/pages/login/login') }
</script>

<style scoped>
.cc-page { min-height: 100vh; background: var(--t-bg-fff); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
/* 原站实测：logo x=152 y=124 86×86；标题 x=42 y=274 20px；6格 y=365 约38×43；蓝按钮 y=474 w=300 h=49 */
.cc-brand { display: flex; justify-content: center; padding-top: 80px; }
.cc-logo { width: 86px; height: 86px; object-fit: cover; border-radius: 14px; }
.cc-body { padding: 64px 42px 0; }
.cc-title { font-size: 20px; font-weight: 600; color: var(--t-fg-111); }
.cc-sub { font-size: 11px; color: var(--t-fg-999); margin-top: 8px; }
.cc-cells { display: flex; gap: 11px; margin-top: 40px; }
.cc-cell { width: 38px; height: 43px; border: 1px solid #d5d5d5; border-radius: 8px; text-align: center; font-size: 20px; color: var(--t-fg-111); outline: none; background: var(--t-bg-fff); }
.cc-cell:focus { border-color: #2a51ef; }
.cc-resend { font-size: 11px; color: #2a51ef; margin-top: 14px; }
.cc-primary { height: 49px; margin-top: 34px; background: #2a51ef; color: var(--t-fg-fff); font-size: 15px; border-radius: 25px; display: flex; align-items: center; justify-content: center; }
.cc-link { text-align: center; font-size: 12px; color: var(--t-fg-888); margin-top: 14px; }
.cc-agree { display: flex; align-items: center; justify-content: center; margin-top: 60px; }
.cc-checkbox { width: 14px; height: 14px; border-radius: 50%; background: #fbc72b; display: flex; align-items: center; justify-content: center; margin-right: 6px; }
.cc-agree-text { font-size: 12px; color: var(--t-fg-999); }
.toast { position: fixed; left: 50%; top: 46%; transform: translate(-50%, -50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); font-size: 14px; padding: 10px 18px; border-radius: 6px; z-index: 99; }
</style>
