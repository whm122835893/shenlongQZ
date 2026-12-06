<template>
  <div class="nt-page">
    <!-- 顶部三大 tab（原站结构：官方公告 / 新闻中心 / 谣言曝光）；公告页是 tab 页，无返回箭头（塞波岛同） -->
    <div class="nt-topbar">
      <div v-for="(t, i) in topTabs" :key="t" class="nt-tab" :class="{ on: activeTopTab === i }" @click="switchTopTab(i)">{{ t }}</div>
    </div>
    <div class="nt-search" @click="goSearch">
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#8b93a7" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 L21 21"/></svg>
      <span>搜索关键词...</span>
    </div>
    <!-- 谣言曝光：原站未登录时列表接口 401，页面只有搜索框，无分类/列表 -->
    <template v-if="activeTopTab !== 2">
      <!-- 内容区（下拉刷新只推这块；顶栏+搜索框固定不动，logo 从搜索框下方展开） -->
      <div class="nt-content">
        <div class="nt-cats">
          <span v-for="(c, i) in currentCats" :key="c" class="nt-cat2" :class="{ on: i === activeCat }" @click="activeCat = i">{{ c }}</span>
        </div>
      <!-- 卡片列表（塞波岛：#F6F6F6 圆角12 卡片，左图64 + 16px粗标题 + New/时间 + 底部分类行带箭头） -->
      <div v-if="filteredList.length" class="nt-list">
      <div v-for="item in filteredList" :key="item.id" class="nt-card" @click="openDetail(item)">
        <div class="nt-main">
          <img class="nt-img" :src="item.img" alt="" />
          <div class="nt-body">
            <div class="nt-title">{{ item.title }}</div>
            <div class="nt-meta">
              <span v-if="isNew(item)" class="nt-new">New</span>
              <span class="nt-time">{{ fmtTime(item.time) }}</span>
            </div>
          </div>
        </div>
        <div class="nt-foot">
          <span class="nt-cat">【{{ item.type }}】</span>
          <svg class="nt-arrow" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>
        </div>
      </div>
    </div>
      <div v-else class="nt-empty">
        <img class="u-empty-light" src="@/assets/images/market/empty_box.png" alt="" />
        <img class="u-empty-dark" src="@/assets/images/home/search-empty.png" alt="" />
        <span class="u-empty-text">目前没有任何数据</span>
      </div>
      </div>
    </template>
    <div v-if="toast" class="toast">{{ toast }}</div>
    <!-- 公告页为底部 tab 页（塞波岛同）：常驻 tabbar，高亮「公告」 -->
    <TabBar active="公告" @switch="onTabSwitch" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { usePullRefresh } from '@/composables/usePullRefresh'
import TabBar from '@/components/TabBar.vue'
import imgPangu from '@/assets/images/home/goods_pangu.jpg'
import imgFeilong from '@/assets/images/market/goods_feilong.jpg'
import imgFenghuang from '@/assets/images/market/goods_fenghuang.jpg'
const router = useRouter()
const toast = ref('')
function goSearch() { router.push({ path: '/pages/notice/search' }) }
// 原站结构：顶部三大 tab；官方公告下再按分类筛选
const topTabs = ['官方公告', '新闻中心', '谣言曝光']
const activeTopTab = ref(0)   // 0 官方公告 / 1 新闻中心 / 2 谣言曝光
function switchTopTab(i) { activeTopTab.value = i; activeCat.value = 0 }
// 二级分类行（官方公告 tab 下）：顺序按塞波岛「全部 / 寄售 / 上新 / 活动 / 运营 / 限价」
const cats = ['全部', '寄售公告', '上新公告', '活动公告', '运营公告', '限价公告']
const activeCat = ref(0)
// 原站实测：新闻中心分类只有「全部」；谣言曝光无分类栏
const currentCats = computed(() => (activeTopTab.value === 1 ? ['全部'] : cats))
const list = [
  { id: 54, title: '平天大圣，威震山河，群妖聚首，西游再启《牛魔王》合成活动公告', type: '合成公告', time: '2026-12-03 10:13:44', img: imgPangu },
  { id: 76, title: '《四海聚财》兑换活动公告', type: '活动公告', time: '2026-12-03 09:28:40', img: imgFenghuang },
  { id: 75, title: '《黑风大王》开启寄售，晚安', type: '寄售公告', time: '2026-12-03 00:33:34', img: imgFeilong },
  { id: 74, title: '月黑风高正是行动时，《黑风大王》合成活动', type: '活动公告', time: '2026-12-02 23:34:09', img: imgPangu },
  { id: 73, title: '“祥光落处，喜从天降，福运相伴，喜乐绵长！”《喜从天降》合成活动来袭！（触发技能）', type: '活动公告', time: '2026-12-02 22:44:37', img: imgFenghuang },
  { id: 72, title: '《喜糖》福利合成活动来袭！', type: '活动公告', time: '2026-12-02 22:27:05', img: imgFeilong },
  { id: 71, title: '《NVDA芯片》开启寄售！', type: '寄售公告', time: '2026-12-01 22:06:27', img: imgPangu },
  { id: 70, title: '《宝珠》提升寄售限价！', type: '限价公告', time: '2026-12-01 22:00:52', img: imgFenghuang },
  { id: 69, title: '“祥光落处，喜从天降，福运相伴，喜乐绵长！”《喜从天降》合成活动来袭！', type: '活动公告', time: '2026-12-01 22:00:01', img: imgFeilong },
  { id: 68, title: '运营告！', type: '运营公告', time: '2026-11-30 20:44:00', img: imgPangu },
  { id: 66, title: '《神王宙斯》开启寄售！', type: '寄售公告', time: '2026-11-30 20:18:05', img: imgFenghuang },
  { id: 65, title: '藏品《NVDA芯片》上新！', type: '上新公告', time: '2026-11-29 20:16:31', img: imgFeilong },
]
// 塞波岛规则：当天发布的公告显示红色 New（12/03 截图里前三条 12/03 的有 New，12/02 的没有）
// 本项目为静态 mock 数据，基准取列表里最新公告的日期而非系统当天，避免时间一过 New 全消失
const newestDay = list.reduce((max, item) => (item.time.slice(0, 10) > max ? item.time.slice(0, 10) : max), '')
function isNew(item) { return item.time.slice(0, 10) === newestDay }
// 塞波岛时间格式：2026/12/03 13:04:30
function fmtTime(t) { return t.replace(/-/g, '/') }
const filteredList = computed(() => {
  // 原站实测：新闻中心列表为空；谣言曝光未登录 401 → 均为空态
  if (activeTopTab.value !== 0) return []
  if (activeCat.value === 0) return list
  return list.filter((x) => x.type === cats[activeCat.value])
})
// 原站 w-notice 的 viewNotice：普通公告跳详情 noticeDetails?id=xxx
function openDetail(item) { router.push({ path: '/pages/notice/noticeDetails', query: { id: item.id } }) }
function goBack() { router.back() }
// tabbar 切换：与其他 tab 页一致的真实跳转
function onTabSwitch(item) { if (item.path !== '/pages/notice/notice') router.push({ path: item.path }) }
// 下拉刷新（原站 mescroll：公告页可下拉重新加载）
// top=86：顶栏 44 + 搜索框 42 —— logo 从搜索框下方展开，不遮挡顶部 tab；
// contentSelector：只推分类行+列表，顶栏/搜索框固定（并避免 transform 影响内部 fixed tabbar）
usePullRefresh(async () => { await new Promise((r) => setTimeout(r, 500)) }, { top: 86, contentSelector: '.nt-content' })
</script>

<style scoped>
.nt-page { min-height: 100vh; background: var(--t-bg-fff); padding-bottom: calc(64px + env(safe-area-inset-bottom)); }
/* 顶部三大 tab（原站实测：17px，space-around；选中加粗 + 黄下划线），tab 页无返回箭头 */
.nt-topbar { display: flex; justify-content: space-around; align-items: center; height: 44px; padding: 0 16px; }
.nt-tab { position: relative; font-size: 17px; color: var(--t-fg-333); cursor: pointer; }
.nt-tab.on { color: var(--t-fg-161616); font-weight: 700; }
.nt-tab.on::after { content: ''; position: absolute; left: 50%; bottom: -4px; transform: translateX(-50%); width: 18px; height: 2px; background: #fbc72b; border-radius: 2px; }
/* 搜索框：市场页同款（白底 + 边框 #E6E8EE + 圆角17，占位"搜索关键词..." 13px #8B93A7） */
.nt-search { height: 34px; margin: 6px 16px 0; background: var(--t-bg-fff); border: 1px solid #e6e8ee; border-radius: 6px; /* 按用户要求圆角改 6px */ box-sizing: border-box; display: flex; align-items: center; padding: 0 10px; color: #8b93a7; font-size: 13px; gap: 6px; }
/* 二级分类行：14px，gap 8，选中黄底 #FCC82B 圆角8 */
.nt-cats { display: flex; gap: 8px; padding: 14px 16px 0; overflow-x: auto; scrollbar-width: none; }
.nt-cats::-webkit-scrollbar { display: none; }
.nt-cat2 { font-size: 14px; color: #616161; white-space: nowrap; cursor: pointer; padding: 5px 10px; border-radius: 8px; }
.nt-cat2.on { background: #fcc82b; color: var(--t-fg-1e1e1e); font-weight: 700; }
/* 卡片：塞波岛实测 .item-v(bg #F6F6F6 / radius 12 / pad 10 / mb 10) */
.nt-list { padding: 14px 16px 0; }
.nt-card { background: var(--t-bg-f6f6f6); border-radius: 12px; padding: 10px; margin-bottom: 10px; cursor: pointer; }
/* 上半：图 64×64 r12 + 标题 16px 700 两行；底部分隔线 1px #E3E3E3，pb 12px */
.nt-main { display: flex; align-items: flex-start; padding-bottom: 12px; border-bottom: 1px solid var(--t-bd-e0e0e0); }
.nt-img { width: 64px; height: 64px; border-radius: 12px; object-fit: cover; flex-shrink: 0; }
.nt-body { flex: 1; margin-left: 12px; min-width: 0; }
.nt-title { font-size: 16px; font-weight: 700; color: var(--t-fg-000); line-height: 1.2; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
/* New（红 10px 700）+ 时间（10px #9E9F9F，斜杠格式） */
.nt-meta { display: flex; align-items: center; margin-top: 10px; }
.nt-new { font-size: 10px; font-weight: 700; color: #ff0000; margin-right: 4px; }
.nt-time { font-size: 10px; color: var(--t-fg-999); }
/* 下半：分类 12px #999 + 右箭头 */
.nt-foot { display: flex; align-items: center; justify-content: space-between; margin-top: 15px; }
.nt-cat { font-size: 12px; color: var(--t-fg-999); }
.nt-arrow { color: var(--t-fg-333); flex-shrink: 0; }
.nt-empty { display: flex; flex-direction: column; align-items: center; padding: 90px 0 0; }
.nt-empty img { width: 140px; height: 140px; object-fit: contain; }
.nt-empty span { font-size: 13px; color: var(--t-fg-999); margin-top: 4px; }
.toast { position: fixed; left: 50%; top: 46%; transform: translate(-50%, -50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); font-size: 14px; padding: 10px 18px; border-radius: 6px; z-index: 99; }
</style>
