<template>
  <div class="nt-page">
    <div class="nt-topbar">
      <div class="nt-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div v-for="(t, i) in topTabs" :key="t" class="nt-tab" :class="{ on: activeTopTab === i }" @click="switchTopTab(i)">{{ t }}</div>
    </div>
    <div class="nt-search" @click="goSearch">
      <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#aeaeae" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/></svg>
      <span>请输入搜索内容</span>
    </div>
    <!-- 谣言曝光：原站未登录时列表接口 401，页面只有搜索框，无分类/空态 -->
    <template v-if="activeTopTab !== 2">
      <div class="nt-cats">
        <span v-for="(c, i) in currentCats" :key="c" class="nt-cat" :class="{ on: i === activeCat }" @click="activeCat = i">{{ c }}</span>
      </div>
      <div v-if="filteredList.length" class="nt-list">
        <div v-for="item in filteredList" :key="item.id" class="nt-item" @click="openDetail(item)">
          <div class="nt-item-title"><span class="nt-new">NEW</span>{{ item.title }}</div>
          <div class="nt-item-meta"><span class="nt-type">{{ item.type }}</span><span class="nt-time">{{ item.time }}</span></div>
        </div>
      </div>
      <div v-else class="nt-empty">
        <img class="u-empty-light" src="@/assets/images/market/empty_box.png" alt="" />
        <img class="u-empty-dark" src="@/assets/images/home/search-empty.png" alt="" />
        <span class="u-empty-text">目前没有任何数据</span>
      </div>
    </template>
    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { usePullRefresh } from '@/composables/usePullRefresh'
import emptyImg from '@/assets/images/home/search-empty.png'
const router = useRouter()
const toast = ref('')
const topTabs = ['官方公告', '新闻中心', '谣言曝光']
const activeTopTab = ref(0)   // 0 官方公告 / 1 新闻中心 / 2 谣言曝光
function switchTopTab(i) { activeTopTab.value = i; activeCat.value = 0 }
function goSearch() { router.push({ path: '/pages/notice/search' }) }
const cats = ['全部', '活动公告', '上新公告', '寄售公告', '运营公告', '限价公告']
const activeCat = ref(0)
// 原站实测：新闻中心分类只有「全部」；谣言曝光无分类栏
const currentCats = computed(() => (activeTopTab.value === 1 ? ['全部'] : cats))
const list = [
  { id: 54, title: '【彪子文创活动公告】趣味签到合成活动来袭！', type: '活动公告', time: '2026-11-28 14:05:34' },
  { id: 76, title: '【彪子文创运营公告】晚安告！', type: '运营公告', time: '2026-11-28 23:09:46' },
  { id: 75, title: '【彪子文创活动公告】“一盏屠苏辞旧岁，半杯暖意纳新祥！”《神级屠苏酒》首期全民合成活动来袭！', type: '活动公告', time: '2026-11-28 23:09:27' },
  { id: 74, title: '【彪子文创活动公告】《喜糖》福利合成活动来袭！', type: '活动公告', time: '2026-11-28 22:58:31' },
  { id: 73, title: '【彪子文创活动公告】“祥光落处，喜从天降，福运相伴，喜乐绵长！”《喜从天降》合成活动来袭！（触发技能）', type: '活动公告', time: '2026-11-28 22:44:37' },
  { id: 72, title: '【彪子文创活动公告】“祥光落处，喜从天降，福运相伴，喜乐绵长！”《喜从天降》合成活动来袭！（通道恢复）', type: '活动公告', time: '2026-11-28 22:27:05' },
  { id: 71, title: '【彪子文创寄售公告】《NVDA芯片》开启寄售！', type: '寄售公告', time: '2026-11-28 22:06:27' },
  { id: 70, title: '【彪子文创限价公告】《宝珠》提升寄售限价！', type: '限价公告', time: '2026-11-28 22:00:52' },
  { id: 69, title: '【彪子文创活动公告】“祥光落处，喜从天降，福运相伴，喜乐绵长！”《喜从天降》合成活动来袭！', type: '活动公告', time: '2026-11-28 22:00:01' },
  { id: 68, title: '【彪子文创运营公告】运营告！', type: '运营公告', time: '2026-11-28 20:44:00' },
  { id: 66, title: '【彪子文创寄售公告】《神王宙斯》开启寄售！', type: '寄售公告', time: '2026-11-28 20:18:05' },
  { id: 65, title: '【彪子文创活动公告】藏品《NVDA芯片》上新！', type: '活动公告', time: '2026-11-28 20:16:31' },
  { id: 64, title: '【彪子文创活动公告】《神王宙斯》升级活动来袭！', type: '活动公告', time: '2026-11-28 19:11:29' },
  { id: 62, title: '【彪子文创寄售公告】《盘古开天（真）》开启寄售！', type: '寄售公告', time: '2026-11-28 17:36:48' },
  { id: 61, title: '【彪子文创活动公告】赋能藏品《关帝圣君》上新！', type: '活动公告', time: '2026-11-28 17:36:19' },
]
const filteredList = computed(() => {
  // 原站实测：新闻中心 ant_news/list total=0；谣言曝光未登录 401 → 均为空态
  if (activeTopTab.value !== 0) return []
  if (activeCat.value === 0) return list
  return list.filter((x) => x.type === cats[activeCat.value])
})
// 原站 w-notice 的 viewNotice：普通公告跳详情 noticeDetails?id=xxx
function openDetail(item) { router.push({ path: '/pages/notice/noticeDetails', query: { id: item.id } }) }
function goBack() { router.back() }
// 下拉刷新（原站 mescroll：公告页可下拉重新加载）
usePullRefresh(async () => { await new Promise((r) => setTimeout(r, 500)) })
</script>

<style scoped>
.nt-page { min-height: 100vh; background: var(--t-bg-fff); }
/* 原站实测：顶部三tab y=17 17px；搜索框 y=67；分类标签 y=114；列表标题 y=156/233 15px，行距77 */
.nt-topbar { position: relative; display: flex; justify-content: space-around; align-items: center; height: 44px; padding: 0 40px; }
.nt-back { position: absolute; left: 12px; top: 0; height: 44px; display: flex; align-items: center; }
.nt-back img { width: 10px; height: 18px; object-fit: contain; }
.nt-tab { position: relative; font-size: 17px; color: var(--t-fg-333); cursor: pointer; }
.nt-tab.on { color: var(--t-fg-161616); font-weight: 700; }
.nt-tab.on::after { content: ''; position: absolute; left: 50%; bottom: -4px; transform: translateX(-50%); width: 18px; height: 2px; background: #fbc72b; border-radius: 2px; }
.nt-search { height: 30px; margin: 8px 16px 0; background: var(--t-bg-f5f5f7); border-radius: 15px; display: flex; align-items: center; padding: 0 12px; color: #aeaeae; font-size: 11px; }
.nt-search svg { margin-right: 6px; }
.nt-cats { display: flex; gap: 22px; padding: 14px 16px 0; overflow-x: auto; }
.nt-cat { font-size: 14px; color: #616161; white-space: nowrap; }
.nt-cat.on { color: var(--t-fg-000); font-weight: 700; }
.nt-list { padding: 6px 16px 0; }
.nt-empty { display: flex; flex-direction: column; align-items: center; padding: 90px 0 0; }
.nt-empty img { width: 140px; height: 140px; object-fit: contain; }
.nt-empty span { font-size: 13px; color: var(--t-fg-999); margin-top: 4px; }
.nt-item { padding: 20px 0 18px; border-bottom: 1px solid var(--t-bd-f2f2f2); }
.nt-item-title { font-size: 15px; color: var(--t-fg-161616); line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.nt-new { display: inline-block; font-size: 9px; color: var(--t-fg-fff); background: #fec829; border-radius: 3px; padding: 0 3px; margin-right: 5px; vertical-align: 2px; font-weight: 400; }
.nt-item-meta { display: flex; justify-content: space-between; margin-top: 10px; }
.nt-type { font-size: 12px; color: var(--t-fg-4a4a4a); }
.nt-time { font-size: 12px; color: #adb1b6; }
.toast { position: fixed; left: 50%; top: 46%; transform: translate(-50%, -50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); font-size: 14px; padding: 10px 18px; border-radius: 6px; z-index: 99; }
</style>
