<template>
  <div class="safe-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">安全中心</div>
    </div>

    <div class="safe-body">
      <!-- 密码设置组 -->
      <div class="safe-card">
        <div class="safe-row" @click="noop">
          <span>修改操作密码</span>
          <img class="safe-arrow" src="@/assets/images/my/arrow_right_black.png" alt=">" />
        </div>
        <div class="safe-row" @click="noop">
          <span>修改登录密码</span>
          <img class="safe-arrow" src="@/assets/images/my/arrow_right_black.png" alt=">" />
        </div>
        <div class="safe-row">
          <span>匿名寄售</span>
          <div class="switch" :class="{ on: anonymous }" @click="anonymous = !anonymous">
            <div class="switch-dot" />
          </div>
        </div>
      </div>

      <!-- 口令/地址组 -->
      <div class="safe-card">
        <div class="safe-row safe-row-btn">
          <div class="safe-rl">
            <span>本账号持仓信息口令</span>
            <div class="safe-tip">口令中包含个人持仓信息,请谨慎操作</div>
          </div>
          <div class="safe-action" @click="showToast('已复制')">复制</div>
        </div>
        <div class="safe-row safe-row-btn">
          <span>Conflux 地址</span>
          <div class="safe-action" @click="showToast('已复制')">复制</div>
        </div>
        <div class="safe-row safe-row-btn">
          <span>生成身份识别码</span>
          <div class="safe-action" @click="showToast('已生成')">生成</div>
        </div>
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
const anonymous = ref(false)
function goBack() { router.back() }
function noop() {}
function showToast(t) {
  toast.value = t
  setTimeout(() => (toast.value = ''), 1500)
}
</script>

<style scoped>
.safe-page { min-height: 100vh; background: var(--t-bg-fff); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 16px; font-weight: 600; color: var(--t-fg-111); }
.safe-body { padding: 8px 12px; }
.safe-card { background: var(--t-bg-f6f6f6); border-radius: 12px; padding: 0 14px; margin-bottom: 12px; }
.safe-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 52px;
  font-size: 14px;
  color: var(--t-fg-111);
  border-bottom: 1px solid var(--t-bd-ececec);
}
.safe-row:last-child { border-bottom: none; }
.safe-arrow { width: 6px; height: 11px; object-fit: contain; }
.switch { width: 40px; height: 22px; border-radius: 11px; background: #e0e0e0; position: relative; transition: background .2s; }
.switch.on { background: #ffc833; }
.switch-dot { position: absolute; top: 2px; left: 2px; width: 18px; height: 18px; border-radius: 50%; background: var(--t-bg-fff); box-shadow: 0 1px 3px rgba(0,0,0,.2); transition: left .2s; }
.switch.on .switch-dot { left: 20px; }
.safe-row-btn { padding: 12px 0; }
.safe-rl { display: flex; flex-direction: column; gap: 6px; }
.safe-tip { font-size: 11px; color: #f5524b; }
.safe-action { background: #ffc833; color: var(--t-fg-111); font-size: 12px; padding: 6px 14px; border-radius: 6px; flex-shrink: 0; }
.toast { position: fixed; bottom: 80px; left: 50%; transform: translateX(-50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); padding: 10px 20px; border-radius: 6px; font-size: 14px; }
</style>
