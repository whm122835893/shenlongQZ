<template>
  <div class="fp-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
    </div>
    <div class="fp-logo">
      <img src="@/assets/images/logo/login_icon.png" alt="" />
    </div>
    <div class="fp-body">
      <div class="fp-title">忘记密码</div>
      <div class="fp-sub">验证手机号后可重置登录密码</div>
      <div class="fp-fields">
        <div class="fp-field"><input v-model="phone" type="number" placeholder="请输入本人实名认证的手机号" /></div>
        <div class="fp-field fp-field-code">
          <input v-model="code" type="number" placeholder="验证码" />
          <span class="fp-getcode" @click="getCode">获取验证码</span>
        </div>
        <div class="fp-field"><input v-model="pwd" type="password" placeholder="请输入新密码" /></div>
        <div class="fp-field"><input v-model="pwd2" type="password" placeholder="请确认新密码" /></div>
      </div>
      <div class="fp-primary" @click="confirm">确认</div>
    </div>
    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const phone = ref(''); const code = ref(''); const pwd = ref(''); const pwd2 = ref('')
const toast = ref('')
function showToast(m) { toast.value = m; setTimeout(() => (toast.value = ''), 1200) }
function goBack() { router.back() }
function getCode() { if (!phone.value) return showToast('请输入手机号'); showToast('验证码已发送') }
function confirm() {
  if (!phone.value || !pwd.value) return showToast('请填写完整信息')
  if (pwd.value !== pwd2.value) return showToast('两次密码不一致')
  showToast('密码重置成功'); setTimeout(() => router.push('/pages/login/login'), 1200)
}
</script>

<style scoped>
.fp-page {
  min-height: 100vh;
  box-sizing: border-box;
  background: var(--t-bg-fff);
  /* 真机状态栏安全区留白，防止返回箭头被压 */
  padding-top: env(safe-area-inset-top);
}
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.fp-logo { padding: 20px 24px 0; }
.fp-logo img { width: 104px; height: 104px; object-fit: contain; }
.fp-body { padding: 35px 24px 0; }
.fp-title { font-size: 24px; font-weight: 700; color: var(--t-fg-111); }
.fp-sub { font-size: 12px; color: var(--t-fg-aaa); margin-top: 8px; }
.fp-fields { margin-top: 44px; }
.fp-field { height: 62px; border-bottom: 1px solid var(--t-bd-eee); display: flex; align-items: center; }
.fp-field input { flex: 1; border: none; outline: none; font-size: 16px; color: var(--t-fg-111); background: transparent; }
.fp-field input::placeholder { color: var(--t-fg-bbb); }
.fp-getcode { font-size: 14px; color: var(--t-fg-111); flex-shrink: 0; }
.fp-primary { height: 49px; margin-top: 16px; background: #ffc833; color: var(--t-fg-161616); font-size: 16px; font-weight: 600; border-radius: 24px; display: flex; align-items: center; justify-content: center; }
.toast { position: fixed; left: 50%; top: 46%; transform: translate(-50%, -50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); font-size: 14px; padding: 10px 18px; border-radius: 6px; z-index: 99; }
</style>
