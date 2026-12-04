<template>
  <div class="my-page">
    <!-- 导航栏（原站 u-navbar：44px，无标题） -->
    <div class="navbar" />

    <div class="page-content">
      <!-- 用户信息（原站 .profile-section 实测：头像 49×49 圆形，
           昵称 16px/500 #1E1E1E，钱包地址 12px #9A9A9A + 复制图标 12×12，
           右侧箭头 6×11） -->
      <div class="profile-section" @click="onProfileClick">
        <img class="avatar" :src="avatar" alt="头像" />
        <div class="profile-info">
          <div v-if="!loggedIn" class="username username-login">请登录</div>
          <template v-else>
            <div class="username">{{ userInfo.nickname }}</div>
            <div class="wallet-row">
              <span class="wallet-text">钱包地址：{{ walletShort }}</span>
              <img
                class="copy-icon dark-invert"
                :src="copyIcon"
                alt="复制"
                @click.stop="copyAddress"
              />
            </div>
          </template>
        </div>
        <img class="arrow-icon dark-invert" :src="arrowIcon" alt="详情" />
      </div>

      <!-- 托管横幅（原站 .banner-section 实测：358×62 圆角8，图片 mine_kapai.png） -->
      <div class="banner-section" @click="go('/pages/my/empty')">
        <img class="banner-img" :src="bannerImg" alt="托管" />
      </div>

      <!-- 订单卡片（原站 .section-card 实测：Tab 72×29 圆角5 选中底 #F6F6F6；
           图标 49×49，文字 12px #1E1E1E） -->
      <div class="section-card">
        <div class="order-tabs">
          <div class="order-tabs-left">
            <div
              v-for="t in orderTabs"
              :key="t"
              class="order-tab"
              :class="{ active: orderTab === t }"
              @click="orderTab = t"
            >
              <span>{{ t }}</span>
            </div>
          </div>
          <div class="sales-record" @click="go('/pages/order/list?current=0')">
            <span>售出记录</span>
            <img class="arrow-icon-sm dark-invert" :src="arrowIcon" alt=">" />
          </div>
        </div>
        <div class="icon-grid">
          <div
            v-for="g in orderGrid"
            :key="g.name"
            class="icon-item"
            @click="go(g.path)"
          >
            <div class="icon-box">
              <img :src="g.icon" :alt="g.name" />
            </div>
            <span class="icon-name">{{ g.name }}</span>
          </div>
        </div>
      </div>

      <!-- 常用功能（原站实测：标题 15px/500 #1E1E1E） -->
      <div class="section-card">
        <div class="section-title">常用功能</div>
        <div class="icon-grid">
          <div
            v-for="g in funcGrid"
            :key="g.name"
            class="icon-item"
            @click="go(g.path)"
          >
            <div class="icon-box">
              <img :src="g.icon" :alt="g.name" />
            </div>
            <span class="icon-name">{{ g.name }}</span>
          </div>
        </div>
      </div>

      <!-- 菜单列表（原站 .menu-list 实测：行高 50px，图标 18×18，
           文字 14px #1E1E1E，右侧箭头 6×11） -->
      <div class="menu-list">
        <div
          v-for="m in menuList"
          :key="m.name"
          class="menu-item"
          @click="go(m.path)"
        >
          <div class="menu-left">
            <img class="menu-icon dark-invert" :src="m.icon" :alt="m.name" />
            <span>{{ m.name }}</span>
          </div>
          <img class="arrow-icon-sm dark-invert" :src="arrowIcon" alt=">" />
        </div>
      </div>
    </div>

    <CompoundTabBar active="我的" @switch="onTabSwitch" />

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { usePullRefresh } from '@/composables/usePullRefresh'
import { getUserInfo } from '@/api/index.js'
import CompoundTabBar from '@/components/CompoundTabBar.vue'
import defaultAvatar from '@/assets/images/my/logo.png'
const avatar = ref(defaultAvatar)
import bannerImg from '@/assets/images/my/mine_kapai.png'
import copyIcon from '@/assets/images/my/copy.svg'
import arrowIcon from '@/assets/images/my/arrow_right_black.png'
import iconCollection from '@/assets/images/my/collection_light.png'
import iconBlink from '@/assets/images/my/blink_light.png'
import iconResell from '@/assets/images/my/resell_light.png'
import iconAll from '@/assets/images/my/all_light.png'
import iconWallet from '@/assets/images/my/wallet_light.png'
import iconRealname from '@/assets/images/my/realname_light.png'
import iconAddress from '@/assets/images/my/address_light.png'
import iconInvoice from '@/assets/images/my/invoice_light.png'
import iconSecurity from '@/assets/images/my/security_light.png'
import iconThird from '@/assets/images/my/third_accounts_light.png'
import iconSettings from '@/assets/images/my/settings_light.png'

const router = useRouter()

// 原站实测：未登录时"我的"页头像旁显示"请登录"，且不发用户数据请求；点击跳登录页
const loggedIn = computed(() => !!localStorage.getItem('token'))

// 原站 getUserInfo 实测数据（id 50051 / 昵称 SLVgfE3J / 默认头像）
const userInfo = ref({ nickname: 'SLVgfE3J', walletaddr: '0x29c9****f7447' })
// 从本地保存的资料恢复（刷新后 mock 内存 token 映射清空时仍显示最新昵称/头像）
try {
  const saved = JSON.parse(localStorage.getItem('app_profile') || '{}')
  if (saved.nickname) userInfo.value.nickname = saved.nickname
  if (saved.avatar) avatar.value = saved.avatar
} catch { /* ignore */ }
async function loadUserInfo() {
  if (!loggedIn.value) return
  const res = await getUserInfo()
  const u = res.data || {}
  // 昵称取 nickname，钱包地址原站实测为脱敏展示
  if (u.nickname) userInfo.value.nickname = u.nickname
  if (u.avatar) avatar.value = u.avatar
}
loadUserInfo()

// 下拉刷新（原站 mescroll：我的页可下拉重新加载）
usePullRefresh(loadUserInfo)

const walletShort = computed(() => userInfo.value.walletaddr)

const orderTabs = ['数藏订单', '秒转订单', '实物订单']
const orderTab = ref('数藏订单')

// 原站实测 orderIconMap：图标行随订单 tab 切换；秒转/实物订单除求购外全部指向空占位页
const ORDER_GRID_MAP = {
  数藏订单: [
    { name: '藏品', icon: iconCollection, path: '/pages/order/list?current=0' },
    { name: '合成', icon: iconBlink, path: '/pages/order/list?current=1' },
    { name: '寄售', icon: iconResell, path: '/pages/order/list?current=4' },
    { name: '全部', icon: iconAll, path: '/pages/order/list?current=0' },
  ],
  秒转订单: [
    { name: '购买', icon: iconCollection, path: '/pages/my/empty' },
    { name: '寄售', icon: iconBlink, path: '/pages/my/empty' },
    { name: '求购', icon: iconResell, path: '/pages/order/beg/list' },
    { name: '全部', icon: iconAll, path: '/pages/my/empty' },
  ],
  实物订单: [
    { name: '购买', icon: iconCollection, path: '/pages/my/empty' },
    { name: '托管', icon: iconBlink, path: '/pages/my/empty' },
    { name: '寄售', icon: iconResell, path: '/pages/my/empty' },
    { name: '全部', icon: iconAll, path: '/pages/my/empty' },
  ],
}
const orderGrid = computed(() => ORDER_GRID_MAP[orderTab.value] || ORDER_GRID_MAP['数藏订单'])

const funcGrid = [
  { name: '我的钱包', icon: iconWallet, path: '/pages/wallet/wallet' },
  { name: '实名认证', icon: iconRealname, path: '/pages/certification/certification' },
  { name: '地址管理', icon: iconAddress, path: '/pages/my/address/list' },
  { name: '开具发票', icon: iconInvoice, path: '/pages/my/empty' },
]

const menuList = [
  { name: '安全中心', icon: iconSecurity, path: '/pages/my/safe' },
  { name: '第三方绑定', icon: iconThird, path: '/pages/my/empty' },
  { name: '设置', icon: iconSettings, path: '/pages/my/setting' },
]

const toast = ref('')
let toastTimer = null

function showToast(text) {
  toast.value = text
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2000)
}

function todo(name) {
  showToast(`「${name}」页将在后续页面任务中实现`)
}

// 按原站实测路径跳转，支持 ?current=0 形式带 query
function go(target) {
  if (!target) return
  const [path, queryStr] = target.split('?')
  const query = {}
  if (queryStr) {
    queryStr.split('&').forEach((kv) => {
      const [k, v] = kv.split('=')
      query[k] = v
    })
  }
  router.push({ path, query })
}

// 原站实测：未登录点头像区跳登录页；已登录跳个人信息页
function onProfileClick() {
  if (!loggedIn.value) {
    router.push({ path: '/pages/login/login' })
    return
  }
  router.push({ path: '/pages/my/info' })
}

function copyAddress() {
  showToast('已复制（Mock）')
}

function onTabSwitch(item) {
  if (item.path === '/pages/my/my') return
  // 已实现页面真实跳转；其余 tab 待实现
  if (['/pages/index/index', '/pages/compound/compound', '/pages/market/market', '/pages/assets/assets'].includes(item.path)) {
    router.push({ path: item.path })
    return
  }
  router.push({ path: item.path })  // 兜底：tab 全部真实跳转
}
</script>

<style scoped>
.my-page {
  min-height: 100vh;
  background: var(--t-bg-fff);
  padding-bottom: 64px;
}

/* ==== 以下样式值均取自原站「我的」页 DOM 实测 ==== */
.navbar {
  height: 44px;
  background: var(--t-bg-fff);
}

.page-content {
  padding: 12px 16px 0;
}

.profile-section {
  display: flex;
  align-items: center;
  height: 73px;
  cursor: pointer;
}

.avatar {
  width: 49px;
  height: 49px;
  border-radius: 50%;
  background: #f0f0f0;
  object-fit: cover;
}

.profile-info {
  flex: 1;
  margin-left: 12px;
}

.username {
  font-size: 16px;
  font-weight: 500;
  color: var(--t-fg-1e1e1e);
}

.wallet-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 10px;
}

.wallet-text {
  font-size: 12px;
  color: var(--t-fg-9a9a9a);
}

.copy-icon {
  width: 12px;
  height: 12px;
}

.arrow-icon {
  width: 6px;
  height: 11px;
}

.banner-section {
  margin-bottom: 16px;
}

.banner-img {
  display: block;
  width: 358px;
  height: 62px;
  border-radius: 8px;
  object-fit: cover;
}

.section-card {
  margin-bottom: 20px;
}

.order-tabs {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.order-tabs-left {
  display: flex;
  gap: 8px;
}

.order-tab {
  padding: 7.5px 8px;
  border-radius: 5px;
  font-size: 14px;
  color: var(--t-fg-9a9a9a);
  cursor: pointer;
}

.order-tab.active {
  background: var(--t-bg-f6f6f6);
  color: var(--t-fg-1e1e1e);
  font-weight: 500;
}

.sales-record {
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
}

.sales-record span {
  font-size: 12px;
  color: var(--t-fg-9a9a9a);
}

.icon-grid {
  display: flex;
}

.icon-item {
  width: 90px;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
}

.icon-box {
  width: 49px;
  height: 49px;
}

.icon-box img {
  width: 49px;
  height: 49px;
  object-fit: contain;
}

.icon-name {
  margin-top: 6px;
  font-size: 12px;
  color: var(--t-fg-1e1e1e);
}

.section-title {
  height: 23px;
  margin-bottom: 12px;
  font-size: 15px;
  font-weight: 500;
  color: var(--t-fg-1e1e1e);
}

.menu-list {
  margin-bottom: 20px;
}

.menu-item {
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
}

.menu-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.menu-icon {
  width: 18px;
  height: 18px;
}

.menu-left span {
  font-size: 14px;
  color: var(--t-fg-1e1e1e);
}

.arrow-icon-sm {
  width: 6px;
  height: 11px;
}

/* 纯黑透明底图标（箭头、复制、菜单图标）深色模式下黑贴黑不可见，翻成浅色 */
[data-theme="dark"] .dark-invert {
  filter: invert(0.93);
}

.toast {
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 0, 0, 0.75);
  color: var(--t-fg-fff);
  font-size: 13px;
  padding: 10px 18px;
  border-radius: 6px;
  z-index: 200;
  max-width: 70%;
  text-align: center;
}
</style>
