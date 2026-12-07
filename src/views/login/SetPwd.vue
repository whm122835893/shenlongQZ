<template>
  <div class="sp-page">
    <div class="sp-title">设置新密码</div>
    <div class="sp-body">
      <div class="sp-field"><input v-model="pwd" type="password" placeholder="请输入新密码" /></div>
      <div class="sp-field"><input v-model="pwd2" type="password" placeholder="请再次输入新密码" /></div>
      <div class="sp-hint">密码内需同时包含数字、字母，长度在6-12之间</div>
      <div class="sp-primary" @click="confirm">确认</div>
    </div>
    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const pwd = ref(''); const pwd2 = ref('')
const toast = ref('')
function showToast(m) { toast.value = m; setTimeout(() => (toast.value = ''), 1200) }
function confirm() {
  if (!pwd.value || !pwd2.value) return showToast('请填写完整信息')
  if (pwd.value !== pwd2.value) return showToast('两次密码不一致')
  if (!/^(?=.*[0-9])(?=.*[a-zA-Z]).{6,12}$/.test(pwd.value)) return showToast('密码需为6-12位数字和字母组合')
  showToast('设置成功'); setTimeout(() => router.push('/pages/login/login'), 1200)
}
</script>

<style scoped>
.sp-page { min-height: 100vh; background: var(--t-bg-fff); }
/* 原站实测：标题 x=41 y=71 18px；字段 x=61 y=257/329 w=268；提示 y=368 10px；确认 y=458 w=300 h=49 */
.sp-title { position: absolute; left: 41px; top: calc(66px + env(safe-area-inset-top)); font-size: 18px; font-weight: 600; color: var(--t-fg-111); }
.sp-body { padding: 245px 61px 0; }
.sp-field { height: 72px; border-bottom: 1px solid var(--t-bd-eee); display: flex; align-items: center; }
.sp-field input { flex: 1; border: none; outline: none; font-size: 14px; color: var(--t-fg-111); background: transparent; }
.sp-field input::placeholder { color: var(--t-fg-bbb); }
.sp-hint { position: absolute; left: 41px; top: 368px; font-size: 10px; color: var(--t-fg-aaa); }
.sp-primary { position: absolute; left: 61px; top: 458px; width: 268px; height: 49px; background: #ffc833; color: var(--t-fg-161616); font-size: 15px; font-weight: 600; border-radius: 24px; display: flex; align-items: center; justify-content: center; }
.toast { position: fixed; left: 50%; top: 46%; transform: translate(-50%, -50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); font-size: 14px; padding: 10px 18px; border-radius: 6px; z-index: 99; }
</style>
