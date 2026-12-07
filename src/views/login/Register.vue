<template>
  <div class="rg-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
    </div>
    <div class="rg-logo">
      <img src="@/assets/images/logo/login_icon.png" alt="" />
    </div>
    <div class="rg-body">
      <div class="rg-title">注册账号</div>
      <div class="rg-sub">未注册号码将自动创建账号</div>
      <div class="rg-fields">
        <div class="rg-field"><input v-model="phone" type="number" placeholder="请输入本人实名认证的手机号" /></div>
        <div class="rg-field rg-field-code">
          <input v-model="code" type="number" placeholder="验证码" />
          <span class="rg-getcode" @click="getCode">获取验证码</span>
        </div>
        <div class="rg-field"><input v-model="pwd" type="password" placeholder="请输入密码" /></div>
        <div class="rg-field"><input v-model="invite" placeholder="邀请码（选填）" /></div>
      </div>
      <div class="rg-primary" @click="register">注册</div>
      <div class="rg-loginlink" @click="goLogin">已有帐号，去登录</div>
      <div class="rg-agree">
        <span class="rg-checkbox on"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#fff" stroke-width="3"><path d="M4 12l5 5L20 6"/></svg></span>
        <span class="rg-agree-text">我已阅读并同意《用户协议》《隐私政策》</span>
      </div>
    </div>
    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const phone = ref(''); const code = ref(''); const pwd = ref(''); const invite = ref('')
const toast = ref('')
function showToast(m) { toast.value = m; setTimeout(() => (toast.value = ''), 1200) }
function goBack() { router.back() }
function getCode() { if (!phone.value) return showToast('请输入手机号'); showToast('验证码已发送') }
function register() { if (!phone.value || !pwd.value) return showToast('请填写完整信息'); router.push('/pages/index/index') }
function goLogin() { router.push('/pages/login/login') }
</script>

<style scoped>
.rg-page {
  min-height: 100vh;
  box-sizing: border-box;
  background: var(--t-bg-fff);
  /* 真机状态栏安全区留白，防止返回箭头被压 */
  padding-top: env(safe-area-inset-top);
}
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
/* 原站实测：logo x=24 y=64 104×104；标题 x=24 y=203 24px；字段 y=308/370/432/494；注册按钮 y=571 w=342 h=49 圆角24 #ffc833 */
.rg-logo { padding: 20px 24px 0; }
.rg-logo img { width: 104px; height: 104px; object-fit: contain; }
.rg-body { padding: 35px 24px 0; }
.rg-title { font-size: 24px; font-weight: 700; color: var(--t-fg-111); }
.rg-sub { font-size: 12px; color: var(--t-fg-aaa); margin-top: 8px; }
.rg-fields { margin-top: 44px; }
.rg-field { height: 62px; border-bottom: 1px solid var(--t-bd-eee); display: flex; align-items: center; }
.rg-field input { flex: 1; border: none; outline: none; font-size: 16px; color: var(--t-fg-111); background: transparent; }
.rg-field input::placeholder { color: var(--t-fg-bbb); }
.rg-getcode { font-size: 14px; color: var(--t-fg-111); flex-shrink: 0; }
.rg-primary { height: 49px; margin-top: 16px; background: #ffc833; color: var(--t-fg-161616); font-size: 16px; font-weight: 600; border-radius: 24px; display: flex; align-items: center; justify-content: center; }
.rg-loginlink { text-align: center; font-size: 12px; color: var(--t-fg-888); margin-top: 18px; }
.rg-agree { display: flex; align-items: center; justify-content: center; margin-top: 22px; }
.rg-checkbox { width: 14px; height: 14px; border-radius: 50%; background: #fbc72b; display: flex; align-items: center; justify-content: center; margin-right: 6px; }
.rg-agree-text { font-size: 12px; color: var(--t-fg-999); }
.toast { position: fixed; left: 50%; top: 46%; transform: translate(-50%, -50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); font-size: 14px; padding: 10px 18px; border-radius: 6px; z-index: 99; }
</style>
