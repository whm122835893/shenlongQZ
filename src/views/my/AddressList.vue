<template>
  <div class="al-page">
    <!-- 导航栏（原站 u-navbar 44px） -->
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">收货地址</div>
    </div>

    <!-- 空态区（原站实测：addr-empty.png 430×330 + 去添加收货地址按钮） -->
    <div class="al-empty">
      <img class="al-empty-img" src="@/assets/images/my/addr-empty.png" alt="空地址" />
      <div class="al-empty-btn" @click="goEdit">去添加收货地址</div>
    </div>

    <!-- 底部新建按钮 -->
    <div class="al-bottom">
      <div class="al-add-btn" @click="goEdit">新建收货地址</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() { router.back() }
function goEdit() { router.push('/pages/my/address/edit') }
</script>

<style scoped>
.al-page { min-height: 100vh; background: var(--t-bg-fff); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 16px; font-weight: 600; color: var(--t-fg-000); }

.al-empty { display: flex; flex-direction: column; align-items: center; padding-top: 150px; }
.al-empty-img { width: 215px; height: 165px; object-fit: contain; }
.al-empty-btn {
  margin-top: 16px;
  padding: 8px 16px;
  background: #ffc107;
  color: var(--t-fg-fff);
  font-size: 13px;
  border-radius: 6px;
}

.al-bottom { position: fixed; left: 0; right: 0; bottom: 0; padding: 10px 16px 24px; background: var(--t-bg-fff); }
.al-add-btn { height: 44px; background: #ffc107; color: var(--t-fg-fff); font-size: 15px; font-weight: 600; border-radius: 22px; display: flex; align-items: center; justify-content: center; }
</style>
