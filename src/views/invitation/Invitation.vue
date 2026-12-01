<template>
  <div class="iv-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">邀请好友</div>
    </div>

    <!-- 原站实测：顶部背景图 x=0 y=44 w=390 h=232（含标题/副标题/logo） -->
    <img class="iv-topbg" src="@/assets/images/invite/invite_top_bg.png" alt="邀请好友" />

    <!-- 邀请码区 原站实测：标签 x=28 y=288 13px灰；码值 x=144 y=285 17px粗；复制按钮 x=280 y=280 82×30 #b8a9f5 -->
    <div class="iv-code-row">
      <div class="iv-code-label">我的邀请码</div>
      <div class="iv-code-value">K7WRSED</div>
      <div class="iv-copy" @click="copyCode">复制邀请码</div>
    </div>

    <!-- 二维码卡片 原站实测：二维码 x=91 y=367 208×208 -->
    <div class="iv-qr-card">
      <img class="iv-qr" src="@/assets/images/invite/qrcode.png" alt="邀请二维码" />
      <div class="iv-qr-title">彪子文创</div>
      <div class="iv-qr-sub">邀请你加入彪子文创，扫码注册加入我们</div>
    </div>

    <!-- 助力好友 原站实测：标题 x=28 y=706 15px粗；输入框 x=40 y=745 230×26；按钮 x=276 y=739 80×37 #b8a9f5 -->
    <div class="iv-assist">
      <div class="iv-assist-title">助力好友</div>
      <div class="iv-assist-row">
        <input v-model="inviteCode" class="iv-assist-input" type="text" placeholder="填邀请码，助好友" />
        <div class="iv-assist-btn" @click="assist">确认助力</div>
      </div>
    </div>

    <!-- 底部双按钮 原站实测：保存图片 x=16 y=814 174×45 白底紫字；复制链接 x=202 y=814 172×45 紫底白字 -->
    <div class="iv-actions">
      <div class="iv-action iv-action-save" @click="saveImg">保存图片</div>
      <div class="iv-action iv-action-link" @click="copyLink">复制链接</div>
    </div>

    <!-- 邀请记录 -->
    <div class="iv-record">
      <div class="iv-record-title">邀请记录</div>
      <div class="iv-record-head">
        <div>编号</div><div>用户手机</div><div>邀请结果</div>
      </div>
      <div class="iv-record-empty">
        <img class="u-empty-light" src="@/assets/images/market/empty_box.png" alt="" />
        <img class="u-empty-dark" src="@/assets/images/home/search-empty.png" alt="" />
        <div class="u-empty-text">目前没有任何数据</div>
      </div>
    </div>

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import emptyImg from '@/assets/images/consign/search_empty.png'
const router = useRouter()
const inviteCode = ref('')
const toast = ref('')
function show(m) { toast.value = m; setTimeout(() => (toast.value = ''), 1200) }
function goBack() { router.back() }
function copyCode() { show('邀请码已复制') }
function assist() { show(inviteCode.value ? '助力成功' : '请输入邀请码') }
function saveImg() { show('图片已保存') }
function copyLink() { show('链接已复制') }
</script>

<style scoped>
.iv-page { min-height: 100vh; background: var(--t-bg-fff); padding-bottom: 20px; }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.nav-back { position: absolute; left: 13px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 8px; height: 14px; object-fit: contain; }
.nav-title { font-size: 17px; font-weight: 700; color: var(--t-fg-000); }
.iv-topbg { display: block; width: 390px; height: 232px; object-fit: cover; }
.iv-code-row { display: flex; align-items: center; height: 44px; margin: 12px 16px 0; padding: 0 12px; border: 1px solid var(--t-bd-f0f0f0); border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,.04); }
.iv-code-label { font-size: 13px; color: var(--t-fg-9a9a9a); white-space: nowrap; }
.iv-code-value { font-size: 17px; font-weight: 700; color: var(--t-fg-161616); margin-left: auto; margin-right: 12px; }
.iv-copy { font-size: 12px; font-weight: 500; color: var(--t-fg-fff); background: #b8a9f5; border-radius: 7px; padding: 7px 10px; white-space: nowrap; }
.iv-qr-card { margin: 16px 16px 0; border: 1px solid var(--t-bd-f0f0f0); border-radius: 12px; box-shadow: 0 2px 12px rgba(0,0,0,.05); display: flex; flex-direction: column; align-items: center; padding: 14px 0 18px; }
.iv-qr { width: 208px; height: 208px; object-fit: contain; }
.iv-qr-title { font-size: 20px; font-weight: 700; color: var(--t-fg-161616); margin-top: 8px; }
.iv-qr-sub { font-size: 12px; color: #b0b0b0; margin-top: 6px; }
/* 原站实测：助力区/邀请记录区各在带圆角边框的白卡内 */
.iv-assist { margin: 18px 12px 0; border: 1px solid var(--t-bd-f0f0f0); border-radius: 12px; box-shadow: 0 2px 12px rgba(0,0,0,.04); padding: 14px 12px; }
.iv-assist-title { font-size: 15px; font-weight: 600; color: var(--t-fg-161616); }
.iv-assist-row { display: flex; align-items: center; margin-top: 12px; }
.iv-assist-input { flex: 1; height: 38px; background: var(--t-bg-f7f7f9); border-radius: 8px; border: none; outline: none; padding: 0 12px; font-size: 13px; color: var(--t-fg-4a4a4a); }
.iv-assist-input::placeholder { color: #b0b0b0; }
.iv-assist-btn { width: 80px; height: 37px; margin-left: 10px; background: #b8a9f5; color: var(--t-fg-fff); font-size: 13px; font-weight: 500; border-radius: 7px; display: flex; align-items: center; justify-content: center; }
.iv-actions { display: flex; gap: 10px; margin: 14px 16px 0; }
.iv-action { flex: 1; height: 45px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 15px; font-weight: 600; }
.iv-action-save { background: var(--t-bg-fff); color: #b8a9f5; border: 1px solid #b8a9f5; }
.iv-action-link { background: #b8a9f5; color: var(--t-fg-fff); }
.iv-record { margin: 16px 12px 0; border: 1px solid var(--t-bd-f0f0f0); border-radius: 12px; box-shadow: 0 2px 12px rgba(0,0,0,.04); padding: 16px 0 8px; }
.iv-record-title { text-align: center; font-size: 14px; color: var(--t-fg-000); position: relative; }
.iv-record-title::before, .iv-record-title::after { content: ''; position: absolute; top: 50%; width: 60px; height: 1px; background: #e5e5e5; }
.iv-record-title::before { left: 70px; }
.iv-record-title::after { right: 70px; }
.iv-record-head { display: flex; margin: 20px 16px 0; }
.iv-record-head div { flex: 1; text-align: center; font-size: 15px; color: var(--t-fg-000); }
.iv-record-empty { display: flex; flex-direction: column; align-items: center; padding-top: 30px; }
.iv-record-empty img { width: 140px; height: 140px; object-fit: contain; }
.iv-record-empty div { font-size: 13px; color: var(--t-fg-999); margin-top: 4px; }
.toast { position: fixed; left: 50%; top: 46%; transform: translate(-50%, -50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); font-size: 14px; padding: 10px 18px; border-radius: 6px; z-index: 99; }
</style>
