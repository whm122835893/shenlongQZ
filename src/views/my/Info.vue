<template>
  <div class="info-page">
    <!-- 导航栏（原站 u-navbar 44px：返回 + 居中标题） -->
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">个人信息</div>
    </div>

    <div class="info-list">
      <!-- 头像（原站点击→选图→裁剪预览，可改） -->
      <div class="info-row" @click="onAvatar">
        <div class="info-label">头像</div>
        <div class="info-value info-avatar-row">
          <img class="info-avatar" :src="avatar" alt="头像" />
          <img class="info-arrow" src="@/assets/images/my/arrow_right_black.png" alt=">" />
        </div>
      </div>
      <!-- 昵称（原站点击→修改昵称弹层，可改） -->
      <div class="info-row" @click="onNickname">
        <div class="info-label">昵称</div>
        <div class="info-value">
          <span>{{ user.nickname }}</span>
          <img class="info-arrow" src="@/assets/images/my/arrow_right_black.png" alt=">" />
        </div>
      </div>
      <!-- 手机号（原站点击无反应，不可改） -->
      <div class="info-row" @click="noop">
        <div class="info-label">手机号</div>
        <div class="info-value">
          <span>{{ user.mobile }}</span>
          <img class="info-arrow" src="@/assets/images/my/arrow_right_black.png" alt=">" />
        </div>
      </div>
      <!-- 钱包地址 -->
      <div class="info-row" @click="copyAddress">
        <div class="info-label">钱包地址</div>
        <div class="info-value">
          <span>{{ user.wallet }}</span>
          <img class="info-copy" src="@/assets/images/my/copy.svg" alt="复制" />
        </div>
      </div>
    </div>

    <!-- 隐藏的图片选择输入（原站点头像调起相册/拍照） -->
    <input ref="fileInput" class="file-input" type="file" accept="image/*" @change="onFileChange" />

    <!-- 修改昵称弹层（原站实测：标题「修改昵称」+ 占位「请输入昵称」+ 灰色取消 + 黄色确认） -->
    <div v-if="showNickModal" class="modal-mask" @click.self="showNickModal = false">
      <div class="modal-card">
        <div class="modal-title">修改昵称</div>
        <input v-model="nickDraft" class="nick-input" type="text" placeholder="请输入昵称" maxlength="20" />
        <div class="modal-btns">
          <div class="modal-btn cancel" @click="showNickModal = false">取消</div>
          <div class="modal-btn confirm" @click="submitNickname">确认</div>
        </div>
      </div>
    </div>

    <!-- 头像裁剪预览层（原站选图后有「取消/重选/预览/完成」） -->
    <div v-if="showAvatarModal" class="crop-mask">
      <div class="crop-stage">
        <img class="crop-img" :src="avatarDraft" alt="预览" />
      </div>
      <div class="crop-actions">
        <span class="crop-btn" @click="showAvatarModal = false">取消</span>
        <span class="crop-btn" @click="reselectAvatar">重选</span>
        <span class="crop-btn" @click="saveAvatar">完成</span>
      </div>
    </div>

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { getUserInfo, updateProfile } from '@/api/index.js'
import defaultAvatar from '@/assets/images/my/logo.png'

const router = useRouter()
const toast = ref('')
// 原站 getUserInfo 实测：昵称 SLVgfE3J / 手机号 175****1293 / 钱包 0x29c9****f7447
const user = ref({ nickname: 'SLVgfE3J', mobile: '175****1293', wallet: '0x29c9****f7447' })
const avatar = ref(defaultAvatar)
// 刷新后 mock 的内存 token 映射会清空，先从 localStorage 恢复已保存的资料
try {
  const saved = JSON.parse(localStorage.getItem('app_profile') || '{}')
  if (saved.nickname) user.value.nickname = saved.nickname
  if (saved.avatar) avatar.value = saved.avatar
} catch { /* ignore */ }

const showNickModal = ref(false)
const nickDraft = ref('')
const fileInput = ref(null)
const showAvatarModal = ref(false)
const avatarDraft = ref('')

function loadUser() {
  getUserInfo().then((res) => {
    const u = res?.data || {}
    if (u.nickname) user.value.nickname = u.nickname
    if (u.avatar) avatar.value = u.avatar
    if (u.mobile) user.value.mobile = String(u.mobile).replace(/^(\d{3})\d{4}(\d{4})$/, '$1****$2')
  }).catch(() => {})
}
loadUser()

function showToast(msg) {
  toast.value = msg
  setTimeout(() => (toast.value = ''), 1500)
}
function goBack() { router.back() }
function noop() {}
function copyAddress() { showToast('已复制') }

/* ---------- 昵称修改 ---------- */
function onNickname() {
  nickDraft.value = '' // 原站弹出时输入框为空，不预填当前昵称
  showNickModal.value = true
}
async function submitNickname() {
  const nick = nickDraft.value.trim()
  if (!nick) { showToast('请输入昵称'); return }
  const res = await updateProfile({ nickname: nick })
  if (res && res.code === 1) {
    user.value.nickname = nick
    showNickModal.value = false
    showToast('修改成功')
  } else {
    showToast((res && res.msg) || '修改失败')
  }
}

/* ---------- 头像修改 ---------- */
function onAvatar() { fileInput.value && fileInput.value.click() }
function onFileChange(e) {
  const file = e.target.files && e.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (ev) => {
    avatarDraft.value = ev.target.result
    showAvatarModal.value = true
  }
  reader.readAsDataURL(file)
  e.target.value = '' // 允许重复选同一张
}
function reselectAvatar() {
  showAvatarModal.value = false
  fileInput.value && fileInput.value.click()
}
async function saveAvatar() {
  const res = await updateProfile({ avatar: avatarDraft.value })
  if (res && res.code === 1) {
    avatar.value = avatarDraft.value
    showAvatarModal.value = false
    showToast('头像已更新')
  } else {
    showToast((res && res.msg) || '保存失败')
  }
}
</script>

<style scoped>
.info-page { min-height: 100vh; background: var(--t-bg-fff); }
.nav-bar {
  position: relative;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid var(--t-bg-f5f5f5);
}
.nav-back {
  position: absolute;
  left: 16px;
  width: 26px;
  height: 44px;
  display: flex;
  align-items: center;
}
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 16px; font-weight: 600; color: var(--t-fg-111); }
.info-list { padding: 0 16px; }
.info-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 62px;
  border-bottom: 1px solid var(--t-bd-f0f0f0);
}
.info-label { font-size: 15px; font-weight: 600; color: var(--t-fg-111); }
.info-value { display: flex; align-items: center; gap: 10px; font-size: 14px; color: var(--t-fg-666); }
.info-avatar { width: 42px; height: 42px; border-radius: 8px; object-fit: cover; }
.info-avatar-row { gap: 6px; }
.info-arrow { width: 6px; height: 11px; object-fit: contain; }
.info-copy { width: 12px; height: 12px; }
.file-input { display: none; }

/* 修改昵称弹层 */
.modal-mask {
  position: fixed; inset: 0; z-index: 100;
  background: rgba(0,0,0,0.45);
  display: flex; align-items: center; justify-content: center;
}
.modal-card {
  width: 300px; background: var(--t-bg-fff); border-radius: 14px;
  padding: 24px 20px 18px; box-shadow: 0 8px 30px rgba(0,0,0,0.15);
}
.modal-title { text-align: center; font-size: 17px; font-weight: 600; color: var(--t-fg-111); margin-bottom: 18px; }
.nick-input {
  width: 100%; height: 40px; box-sizing: border-box;
  border: 1px solid var(--t-bd-e5e5e5); border-radius: 6px;
  padding: 0 12px; font-size: 14px; color: var(--t-fg-333);
  background: var(--t-bg-fff);
}
.nick-input::placeholder { color: var(--t-fg-999); }
.modal-btns { display: flex; gap: 12px; margin-top: 20px; }
.modal-btn {
  flex: 1; height: 40px; border-radius: 20px;
  display: flex; align-items: center; justify-content: center;
  font-size: 15px; font-weight: 600;
}
.modal-btn.cancel { background: #e6e6e6; color: #666; }
.modal-btn.confirm { background: #fbc72b; color: #000; }

/* 头像裁剪预览层 */
.crop-mask {
  position: fixed; inset: 0; z-index: 100;
  background: rgba(0,0,0,0.85);
  display: flex; flex-direction: column;
}
.crop-stage { flex: 1; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.crop-img { max-width: 86vw; max-height: 70vh; object-fit: contain; border-radius: 8px; }
.crop-actions {
  height: 70px; display: flex; align-items: center; justify-content: space-around;
  padding: 0 20px;
}
.crop-btn { color: #fff; font-size: 15px; padding: 10px 18px; }

.toast {
  position: fixed;
  bottom: 80px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0,0,0,0.75);
  color: var(--t-fg-fff);
  padding: 10px 20px;
  border-radius: 6px;
  font-size: 14px;
  z-index: 200;
}
</style>
