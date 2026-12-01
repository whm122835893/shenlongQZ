<template>
  <div class="cancel-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">注销账号申请</div>
    </div>

    <div class="cancel-body">
      <div class="cancel-h1">注销账号</div>
      <div class="cancel-warn">
        <div class="cancel-warn-b">您正在注销账号</div>
        <div class="cancel-warn-r">请谨慎操作</div>
      </div>

      <div class="cancel-card">
        <div class="cancel-card-b">帐号安全状态：</div>
        <div class="cancel-card-t">您的账号没有被盗风险及违规行为</div>
        <div class="cancel-card-b">帐号安全状态：</div>
        <div class="cancel-card-list">
          <div>1、无法登录；</div>
          <div>2、所有信息将用于删除和清理（包括加入社区、账户余额、发布动态、聊天记录等）；</div>
          <div>3、绑定手机/微信/AppleID/人脸认证等将会解绑；</div>
          <div>4、其他不限于以上所列举的你的账号的资产和权益。</div>
        </div>
      </div>
    </div>

    <div class="cancel-bottom">
      <div class="cancel-btn" @click="onConfirm">确认注销</div>
    </div>

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const toast = ref('')
function goBack() { router.back() }
function onConfirm() {
  toast.value = '注销申请已提交（演示）'
  setTimeout(() => (toast.value = ''), 1800)
}
</script>

<style scoped>
.cancel-page { min-height: 100vh; background: var(--t-bg-f7f7f7); padding-bottom: 100px; }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; background: var(--t-bg-fff); }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 16px; font-weight: 600; color: var(--t-fg-111); }
.cancel-body { padding: 24px 16px 0; }
.cancel-h1 { font-size: 20px; font-weight: 700; color: var(--t-fg-111); }
.cancel-warn { text-align: center; margin-top: 100px; }
.cancel-warn-b { font-size: 15px; font-weight: 600; color: var(--t-fg-111); }
.cancel-warn-r { font-size: 14px; color: #f5524b; margin-top: 6px; }
.cancel-card { background: var(--t-bg-fff); border-radius: 10px; padding: 16px; margin-top: 24px; }
.cancel-card-b { font-size: 14px; font-weight: 600; color: var(--t-fg-111); margin-bottom: 8px; }
.cancel-card-t { font-size: 13px; color: var(--t-fg-333); margin-bottom: 18px; }
.cancel-card-list { font-size: 13px; color: var(--t-fg-333); line-height: 1.9; }
.cancel-bottom { position: fixed; bottom: 0; left: 0; right: 0; padding: 12px 16px 20px; background: var(--t-bg-f7f7f7); }
.cancel-btn { height: 46px; border-radius: 23px; background: #2f6bff; color: var(--t-fg-fff); display: flex; align-items: center; justify-content: center; font-size: 15px; }
.toast { position: fixed; bottom: 100px; left: 50%; transform: translateX(-50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); padding: 10px 20px; border-radius: 6px; font-size: 14px; }
</style>
