<template>
  <div class="ae-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">添加收货地址</div>
    </div>

    <div class="ae-form">
      <div class="ae-row">
        <div class="ae-label">收货人</div>
        <input class="ae-input" v-model="form.name" placeholder="请输入姓名" />
      </div>
      <div class="ae-row">
        <div class="ae-label">手机号码</div>
        <input class="ae-input" v-model="form.mobile" type="tel" placeholder="请输入手机号" />
      </div>
      <div class="ae-row" @click="chooseRegion">
        <div class="ae-label">所在地区</div>
        <div class="ae-input ae-placeholder">{{ form.region || '请选择市区' }}</div>
      </div>
      <div class="ae-row">
        <div class="ae-label">详细地址</div>
        <input class="ae-input" v-model="form.detail" placeholder="街道 小区 门牌号等" />
      </div>
      <div class="ae-row ae-row-switch">
        <div class="ae-label">设置默认收货地址</div>
        <div class="ae-switch" :class="{ on: form.isDefault }" @click="form.isDefault = !form.isDefault">
          <div class="ae-switch-knob"></div>
        </div>
      </div>
    </div>

    <div class="ae-bottom">
      <div class="ae-save-btn" @click="save">保存</div>
    </div>
    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const toast = ref('')
const form = ref({ name: '', mobile: '', region: '', detail: '', isDefault: false })
function goBack() { router.back() }
function chooseRegion() { toast.value = '地区选择（演示）'; setTimeout(() => (toast.value = ''), 1500) }
function save() {
  if (!form.value.name || !form.value.mobile) { toast.value = '请填写收货人和手机号'; setTimeout(() => (toast.value = ''), 1500); return }
  toast.value = '保存成功'
  setTimeout(() => { toast.value = ''; router.back() }, 1200)
}
</script>

<style scoped>
.ae-page { min-height: 100vh; background: var(--t-bg-fff); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 16px; font-weight: 600; color: var(--t-fg-000); }

.ae-form { padding: 0 32px; margin-top: 28px; }
.ae-row { display: flex; align-items: center; min-height: 55px; border-bottom: 1px solid var(--t-bd-f0f0f0); }
.ae-label { width: 93px; flex-shrink: 0; font-size: 14px; font-weight: 600; color: var(--t-fg-000); }
.ae-input { flex: 1; border: none; outline: none; font-size: 14px; color: var(--t-fg-333); background: transparent; }
.ae-input::placeholder { color: var(--t-fg-c8c8c8); }
.ae-placeholder { color: var(--t-fg-c8c8c8); }
.ae-arrow { width: 8px; height: 14px; object-fit: contain; margin-left: 4px; }
.ae-row-switch .ae-label { width: auto; flex: 1; white-space: nowrap; }
.ae-switch { width: 42px; height: 22px; flex-shrink: 0; border-radius: 11px; background: #e5e5e5; position: relative; transition: background .2s; }
.ae-switch.on { background: #ffc107; }
.ae-switch-knob { position: absolute; top: 2px; left: 2px; width: 18px; height: 18px; border-radius: 50%; background: var(--t-bg-fff); transition: left .2s; box-shadow: 0 1px 3px rgba(0,0,0,.15); }
.ae-switch.on .ae-switch-knob { left: 22px; }

.ae-bottom { position: fixed; left: 0; right: 0; bottom: 0; padding: 10px 16px 24px; background: var(--t-bg-fff); }
.ae-save-btn { height: 44px; background: #ffc107; color: var(--t-fg-fff); font-size: 15px; font-weight: 600; border-radius: 8px; display: flex; align-items: center; justify-content: center; }
.toast { position: fixed; left: 50%; bottom: 120px; transform: translateX(-50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); font-size: 13px; padding: 8px 16px; border-radius: 6px; z-index: 99; }
</style>
