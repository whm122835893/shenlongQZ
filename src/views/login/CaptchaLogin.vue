<template>
  <div class="cl-page">
    <div class="cl-brand">
      <img class="cl-logo" src="@/assets/images/logo/logo.png" alt="" />
    </div>
    <div class="cl-form">
      <div class="cl-field">
        <span class="cl-prefix">+86</span>
        <span class="cl-divider"></span>
        <input v-model="phone" class="cl-input" type="number" placeholder="请输入手机号" />
      </div>
      <div class="cl-primary" @click="getCode">获取验证码</div>
      <div class="cl-link" @click="goPwdLogin">密码登录</div>
      <div class="cl-agree">
        <span class="cl-checkbox" :class="{ on: agreed }" @click="agreed = !agreed">
          <svg v-if="agreed" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#fff" stroke-width="3"><path d="M4 12l5 5L20 6"/></svg>
        </span>
        <span class="cl-agree-text">我已阅读《用户协议》和《隐私政策》</span>
      </div>
      <div class="cl-skip" @click="skip">暂不登录？</div>
    </div>
    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const phone = ref('')
const agreed = ref(true)
const toast = ref('')
function showToast(m) { toast.value = m; setTimeout(() => (toast.value = ''), 1200) }
function getCode() { if (!phone.value) return showToast('请输入手机号'); router.push('/pages/login/captchaConfirm') }
function goPwdLogin() { router.push('/pages/login/login') }
function skip() { router.push('/pages/index/index') }
</script>

<style scoped>
.cl-page { min-height: 100vh; background: var(--t-bg-fff); }
/* 原站实测：logo x=152 y=124 86×86；输入框 x=43 y=287 w=304 h=42；蓝按钮 y=364 w=300 h=49 圆角25 */
.cl-brand { display: flex; justify-content: center; padding-top: 124px; }
.cl-logo { width: 86px; height: 86px; object-fit: cover; border-radius: 14px; }
.cl-form { padding: 78px 45px 0; }
.cl-field { height: 42px; background: var(--t-bg-f5f5f7); border-radius: 8px; display: flex; align-items: center; padding: 0 15px; }
.cl-prefix { font-size: 16px; font-weight: 600; color: var(--t-fg-111); }
.cl-divider { width: 1px; height: 16px; background: #d5d5d5; margin: 0 12px; }
.cl-input { flex: 1; border: none; outline: none; background: transparent; font-size: 16px; color: var(--t-fg-111); }
.cl-input::placeholder { color: var(--t-fg-bbb); }
.cl-primary { height: 49px; margin-top: 50px; background: #2a51ef; color: var(--t-fg-fff); font-size: 15px; font-weight: 500; border-radius: 25px; display: flex; align-items: center; justify-content: center; }
.cl-link { text-align: center; font-size: 12px; color: var(--t-fg-888); margin-top: 4px; }
.cl-agree { display: flex; align-items: center; justify-content: center; margin-top: 60px; }
.cl-checkbox { width: 14px; height: 14px; border-radius: 50%; background: #fbc72b; display: flex; align-items: center; justify-content: center; margin-right: 6px; }
.cl-agree-text { font-size: 12px; color: var(--t-fg-999); }
.cl-skip { text-align: center; font-size: 10px; color: var(--t-fg-aaa); margin-top: 18px; }
.toast { position: fixed; left: 50%; top: 46%; transform: translate(-50%, -50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); font-size: 14px; padding: 10px 18px; border-radius: 6px; z-index: 99; }
</style>
