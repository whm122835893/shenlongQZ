<template>
  <div class="sbb-page">
    <!-- 顶部导航（原站 title=以求购价出售） -->
    <div class="sbb-header">
      <div class="sbb-back" @click="goBack">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
          <path d="M15 5 L8 12 L15 19" stroke="#333" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
      <div class="sbb-title">以求购价出售</div>
    </div>

    <!-- 藏品选择列表（原站 info.selected：每个含 user_collection_id / listimg / price / 编号） -->
    <div class="sbb-list">
      <div
        v-for="item in selected"
        :key="item.user_collection_id"
        class="sbb-item"
        :class="{ checked: checkedIds.includes(item.user_collection_id) }"
        @click="toggle(item.user_collection_id)"
      >
        <img class="sbb-item-img" :src="item.listimg" :alt="item.name" />
        <div class="sbb-item-info">
          <div class="sbb-item-row">
            <span class="sbb-item-name">{{ item.name }}</span>
            <span class="sbb-item-price">¥{{ item.price }}</span>
          </div>
          <div class="sbb-item-row">
            <span class="sbb-item-code">编号 #{{ item.collection_code }}</span>
            <span class="sbb-item-own">拥有 {{ item.own_num || 1 }}</span>
          </div>
          <div class="sbb-item-row">
            <span class="sbb-item-code">出售价 ¥{{ item.price }}</span>
          </div>
        </div>
        <div class="sbb-item-check" :class="{ checked: checkedIds.includes(item.user_collection_id) }">
          <svg v-if="checkedIds.includes(item.user_collection_id)" viewBox="0 0 24 24" width="20" height="20" fill="none">
            <circle cx="12" cy="12" r="10" fill="#ffc833" />
            <path d="M7 12 L11 16 L17 9" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <svg v-else viewBox="0 0 24 24" width="20" height="20" fill="none">
            <circle cx="12" cy="12" r="10" stroke="#ccc" stroke-width="2" />
          </svg>
        </div>
      </div>
    </div>

    <!-- 预计收入 -->
    <div class="sbb-income">
      <div class="sbb-income-title">预计收入</div>
      <div class="sbb-income-row">
        <span>总售价：</span><span>¥{{ totalPrice }}</span>
      </div>
      <div class="sbb-income-row">
        <span>综合服务费 ({{ platformRate }}%)：</span><span>{{ platformFee }}</span>
      </div>
      <div class="sbb-income-row">
        <span>预计收入：</span><span>¥{{ income }}</span>
      </div>
    </div>

    <!-- 说明 -->
    <div class="sbb-note">
      <div>以求购价出售说明</div>
      <div>1.成交顺序是以买方发起求购订单的金额由高至低的顺序成交。</div>
      <div>2.买方求购订单的付款钱包和卖方收款账户钱包需要一致才可成交，如果不一致会导致无法成交。</div>
      <div>3.订单一旦成交，不可撤销。</div>
    </div>

    <div class="sbb-bottom-space"></div>

    <!-- 确认出售 -->
    <div class="sbb-footer">
      <div class="sbb-confirm-btn" @click="onConfirm">确认出售</div>
    </div>

    <!-- 操作密码弹窗 -->
    <div v-if="showPwd" class="sbb-mask" @click.self="showPwd = false">
      <div class="sbb-popup">
        <div class="sbb-popup-title">请输入操作密码</div>
        <input v-model="pwd" class="sbb-pwd-input" type="password" placeholder="请输入操作密码" />
        <div class="sbb-popup-btns">
          <div class="sbb-popup-cancel" @click="showPwd = false">取消</div>
          <div class="sbb-popup-ok" @click="onSell">确认</div>
        </div>
      </div>
    </div>

    <div v-if="toast" class="sbb-toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getSellBegInfo } from '@/api'
import searchNiuji from '@/assets/images/market/search_niuji.jpg'

const route = useRoute()
const router = useRouter()
const showPwd = ref(false)
const pwd = ref('')
const toast = ref('')
const checkedIds = ref([])

// 原站无有效求购单，无法实测数据；按编译产物字段结构给出演示数据（不臆造字段，仅占位值演示交互）
const selected = ref([
  { user_collection_id: 921209, name: '丑牛', price: '1000.00', collection_code: 8279, listimg: searchNiuji, own_num: 1 },
])

const platformRate = ref(0)
const checkedList = computed(() => selected.value.filter((i) => checkedIds.value.includes(i.user_collection_id)))
const totalPrice = computed(() => checkedList.value.reduce((s, i) => s + (parseFloat(i.price) || 0), 0).toFixed(2))
const platformFee = computed(() => `- ¥${(Number(totalPrice.value) * platformRate.value / 100).toFixed(2)}`)
const income = computed(() => (Number(totalPrice.value) * (1 - platformRate.value / 100)).toFixed(2))

function toggle(id) {
  const i = checkedIds.value.indexOf(id)
  if (i >= 0) checkedIds.value.splice(i, 1)
  else checkedIds.value.push(id)
}

function onConfirm() {
  if (checkedList.value.length === 0) {
    toast.value = '请选择藏品'
    setTimeout(() => (toast.value = ''), 1500)
    return
  }
  showPwd.value = true
}

function onSell() {
  if (!pwd.value) {
    toast.value = '请输入操作密码'
    return
  }
  showPwd.value = false
  toast.value = `您确认以 ¥${totalPrice.value} 元出售吗？`
  setTimeout(() => (toast.value = ''), 2000)
}

function goBack() {
  router.back()
}
</script>

<style scoped>
.sbb-page {
  min-height: 100vh;
  background: var(--t-bg-fff);
  padding-bottom: 90px;
}
.sbb-header {
  display: flex;
  align-items: center;
  height: 56px;
  padding: 0 16px;
  position: relative;
}
.sbb-back {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.sbb-title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font-size: 16px;
  font-weight: 600;
  color: var(--t-fg-111);
}
.sbb-list {
  padding: 0 16px;
}
.sbb-item {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--t-bg-f6f6f6);
  border-radius: 12px;
  padding: 12px;
  margin-bottom: 12px;
}
.sbb-item.checked {
  background: #fff9ea;
}
.sbb-item-img {
  width: 83px;
  height: 83px;
  border-radius: 8px;
  object-fit: cover;
  flex-shrink: 0;
}
.sbb-item-info {
  flex: 1;
  min-width: 0;
}
.sbb-item-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 5px;
}
.sbb-item-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--t-fg-111);
}
.sbb-item-price {
  font-size: 14px;
  font-weight: 600;
  color: var(--t-fg-111);
}
.sbb-item-code {
  font-size: 12px;
  color: var(--t-fg-999);
}
.sbb-item-own {
  font-size: 12px;
  color: var(--t-fg-999);
}
.sbb-item-check {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}
.sbb-income {
  margin: 16px;
  background: var(--t-bg-f6f6f6);
  border-radius: 12px;
  padding: 16px;
}
.sbb-income-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--t-fg-111);
  margin-bottom: 12px;
}
.sbb-income-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--t-fg-666);
  padding: 5px 0;
}
.sbb-note {
  margin: 0 16px;
  font-size: 12px;
  color: var(--t-fg-999);
  line-height: 1.9;
}
.sbb-note div:first-child {
  color: var(--t-fg-333);
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 4px;
}
.sbb-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 74px;
  background: var(--t-bg-fff);
  border-top: 1px solid var(--t-bd-f0f0f0);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 16px;
}
.sbb-confirm-btn {
  width: 100%;
  height: 44px;
  background: #333;
  color: var(--t-fg-fff);
  border-radius: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  font-weight: 600;
}
.sbb-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  z-index: 100;
}
.sbb-popup {
  width: 100%;
  background: var(--t-bg-fff);
  border-radius: 16px 16px 0 0;
  padding: 20px 16px 30px;
}
.sbb-popup-title {
  font-size: 16px;
  font-weight: 600;
  text-align: center;
  margin-bottom: 16px;
}
.sbb-pwd-input {
  width: 100%;
  height: 44px;
  border: 1px solid var(--t-bd-e0e0e0);
  border-radius: 8px;
  padding: 0 12px;
  font-size: 15px;
  outline: none;
}
.sbb-popup-btns {
  display: flex;
  gap: 12px;
  margin-top: 20px;
}
.sbb-popup-cancel,
.sbb-popup-ok {
  flex: 1;
  height: 44px;
  border-radius: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
}
.sbb-popup-cancel {
  background: #f0f0f0;
  color: var(--t-fg-333);
}
.sbb-popup-ok {
  background: #ffc833;
  color: var(--t-fg-fff);
  font-weight: 600;
}
.sbb-toast {
  position: fixed;
  bottom: 100px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.75);
  color: var(--t-fg-fff);
  padding: 10px 20px;
  border-radius: 6px;
  font-size: 14px;
  z-index: 200;
  max-width: 80%;
  text-align: center;
}
</style>
