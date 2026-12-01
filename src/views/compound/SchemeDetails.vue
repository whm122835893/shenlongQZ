<template>
  <div class="sd-page">
    <div class="sd-back" @click="goBack">
      <img src="@/assets/images/rank/back_white.png" alt="返回" />
    </div>

    <!-- 顶部：成品图 + 标题 -->
    <div class="sd-hero">
      <img class="sd-art" :src="play.image" alt="" />
      <div class="sd-art-title">{{ shortTitle }}</div>
    </div>

    <!-- 合成材料面板 -->
    <div class="sd-panel">
      <div class="sd-title">合成材料</div>
      <div class="sd-slots">
        <div v-for="(slot, i) in slots" :key="i" class="sd-slot" @click="openPicker(i)">
          <img v-if="slot" class="sd-slot-img" :src="slot.main_image" alt="" />
          <div v-else class="sd-slot-btn">一键放入材料</div>
        </div>
      </div>
      <div class="sd-hint" v-if="rule">需 {{ rule.number }} 个{{ ruleName }} · 每人限合 {{ play.user_max }} 次</div>
    </div>

    <!-- 底部立即合成 -->
    <div class="sd-bottom">
      <div class="sd-btn" :class="{ disabled: !canSubmit }" @click="onSubmit">立即合成</div>
    </div>

    <!-- 选藏品弹窗 -->
    <div v-if="pickerShow" class="mask" @click.self="pickerShow = false">
      <div class="picker">
        <div class="picker-head">
          <span class="picker-title">请选择 {{ rule?.number || 12 }} 个藏品</span>
          <span class="picker-close" @click="pickerShow = false">×</span>
        </div>
        <div class="picker-list">
          <div v-for="item in haveList" :key="item.id" class="picker-item" @click="togglePick(item)">
            <img class="picker-img" :src="item.main_image" alt="" />
            <div class="picker-info">
              <div class="picker-name">{{ item.name }}</div>
              <div class="picker-code">{{ item.collection_code }}</div>
            </div>
            <div class="picker-check" :class="{ on: pickedIds.includes(item.id) }">
              <span v-if="pickedIds.includes(item.id)">✓</span>
            </div>
          </div>
          <div v-if="!haveList.length" class="picker-empty">暂无可用藏品</div>
        </div>
        <div v-if="needBuyList.length" class="picker-buy" @click="goBuy">
          <span>没有{{ ruleName }}？</span><span class="picker-buy-link">去购买 ›</span>
        </div>
        <div class="picker-foot">
          <span>已选择 {{ pickedIds.length }} 个</span>
          <div class="picker-ok" :class="{ disabled: pickedIds.length !== (rule?.number || 12) }" @click="confirmPick">确定</div>
        </div>
      </div>
    </div>

    <!-- 确认合成弹窗 -->
    <div v-if="confirmShow" class="mask" @click.self="confirmShow = false">
      <div class="confirm">
        <div class="confirm-title">确认合成</div>
        <div class="confirm-text">{{ confirmText }}</div>
        <div class="confirm-btns">
          <div class="confirm-cancel" @click="confirmShow = false">再想想</div>
          <div class="confirm-ok" @click="doSynthesize">确认合成</div>
        </div>
      </div>
    </div>

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getSynthesisPlayInfo, getSynthesisSelectCollection, synthesizeNow } from '@/api/index.js'

const router = useRouter()
const route = useRoute()
const toast = ref('')
const play = ref({})
const rule = ref(null)
const slots = ref([])          // 每个槽位放一个藏品对象或 null
const haveList = ref([])       // 用户拥有的辰龙
const needBuyList = ref([])    // 需购买的藏品
const pickedIds = ref([])      // 弹窗中勾选的藏品 id
const pickerShow = ref(false)
const confirmShow = ref(false)

const playId = computed(() => String(route.query.play_id || '23'))
const shortTitle = computed(() => (play.value.title || '合成活动').replace(/！$/, '…'))
const ruleName = computed(() => '辰龙')
const canSubmit = computed(() => {
  const need = rule.value?.number || 12
  return slots.value.filter(Boolean).length >= need
})
const confirmText = computed(() => {
  const num = slots.value.filter(Boolean).length
  return `您选择了 ${num} 个藏品，合成成功后将进行销毁/回收/保留，确认合成？`
})

function showToast(text) {
  toast.value = text
  setTimeout(() => (toast.value = ''), 1500)
}
function goBack() { router.back() }

onMounted(async () => {
  const res = await getSynthesisPlayInfo({ play_id: playId.value, grp: route.query.grp || '', classify: route.query.classify || 'regular' })
  if (res.code !== 1 || !res.data) { showToast('玩法不存在'); return }
  play.value = res.data
  rule.value = (res.data.rule_text || [])[0] || null
  const need = rule.value?.number || 12
  slots.value = Array.from({ length: need }, () => null)
})

// 打开选藏品弹窗（重置勾选）
function openPicker() {
  pickedIds.value = []
  pickerShow.value = true
  loadCollections()
}
async function loadCollections() {
  const ids = rule.value?.collection_ids || '78'
  const res = await getSynthesisSelectCollection({ collection_ids: ids })
  if (res.code === 1) {
    haveList.value = res.data?.userHaveCollectionList || []
    needBuyList.value = res.data?.needBuyCollectionList || []
  }
}
function togglePick(item) {
  const i = pickedIds.value.indexOf(item.id)
  if (i >= 0) pickedIds.value.splice(i, 1)
  else {
    const need = rule.value?.number || 12
    if (pickedIds.value.length >= need) { showToast(`最多选 ${need} 个`); return }
    pickedIds.value.push(item.id)
  }
}
function confirmPick() {
  const need = rule.value?.number || 12
  if (pickedIds.value.length !== need) { showToast(`请选择 ${need} 个藏品`); return }
  const picked = haveList.value.filter((x) => pickedIds.value.includes(x.id))
  // 放入槽位（从第 0 个空位开始依次填入）
  let p = 0
  slots.value = slots.value.map((s) => (s ? s : (picked[p++] || null)))
  pickerShow.value = false
}
function goBuy() {
  pickerShow.value = false
  router.push({ path: '/pages/market/marketGoodsList', query: { id: '78', goodsType: 2 } })
}
function onSubmit() {
  if (!canSubmit.value) { showToast('请先放满材料'); return }
  confirmShow.value = true
}
async function doSynthesize() {
  confirmShow.value = false
  const userJson = slots.value.filter(Boolean).map((x) => x.id)
  const res = await synthesizeNow({
    play_id: playId.value,
    grp: route.query.grp || 'A',
    classify: route.query.classify || 'regular',
    user_json: userJson.join(','),
  })
  if (res.code === 1 && res.data?.recordId) {
    router.push({ path: '/pages/compound/result', query: { id: res.data.recordId } })
  } else {
    showToast(res.msg || '合成失败')
  }
}
</script>

<style scoped>
.sd-page { min-height: 100vh; position: relative; background: radial-gradient(ellipse at 50% 42%, #3a2c20 0%, #1c1b1c 38%, #131213 70%, #0e0d0e 100%); padding-bottom: 90px; }
.sd-back { position: absolute; left: 26px; top: 15px; z-index: 5; width: 26px; height: 26px; display: flex; align-items: center; }
.sd-back img { width: 8px; height: 13px; object-fit: contain; }
.sd-hero { display: flex; flex-direction: column; align-items: center; padding-top: 58px; }
/* 原站实测：成品图 x≈88 y=58 w=214 h=214 圆角20 */
.sd-art { width: 214px; height: 214px; border-radius: 20px; object-fit: cover; box-shadow: 0 12px 40px rgba(180,140,90,.3); }
.sd-art-title { margin-top: 12px; font-size: 17px; font-weight: 700; color: var(--t-fg-fff); max-width: 260px; text-align: center; }
.sd-panel { position: relative; margin-top: 26px; background: #080808; border-radius: 20px 20px 0 0; padding: 20px 23px 30px; min-height: 320px; }
.sd-title { font-size: 16px; color: var(--t-fg-fff); margin-bottom: 16px; }
.sd-slots { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
.sd-slot { position: relative; height: 92px; background: #1c1c1c; border-radius: 10px; display: flex; align-items: flex-end; justify-content: center; padding: 8px; box-sizing: border-box; cursor: pointer; }
.sd-slot-img { width: 100%; height: 100%; object-fit: contain; border-radius: 8px; }
.sd-slot-btn { background: #fff; color: #111; font-size: 11px; padding: 4px 10px; border-radius: 14px; }
.sd-hint { margin-top: 16px; font-size: 12px; color: #9a9a9a; }
.sd-bottom { position: fixed; left: 0; right: 0; bottom: 0; padding: 10px 20px 24px; background: linear-gradient(0deg, #080808 70%, transparent); }
.sd-btn { height: 47px; background: #fbc72b; color: var(--t-fg-000); font-size: 16px; font-weight: 600; border-radius: 23px; display: flex; align-items: center; justify-content: center; }
.sd-btn.disabled { background: #7a6a2b; color: #d8d8d8; }
.mask { position: fixed; inset: 0; background: rgba(0,0,0,.6); z-index: 90; display: flex; align-items: flex-end; }
.picker { width: 100%; background: var(--t-bg-fff); border-radius: 16px 16px 0 0; padding: 18px 16px 20px; max-height: 75vh; display: flex; flex-direction: column; }
.picker-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
.picker-title { font-size: 16px; font-weight: 600; color: var(--t-fg-1e1e1e); }
.picker-close { font-size: 24px; color: #999; line-height: 1; }
.picker-list { overflow-y: auto; flex: 1; }
.picker-item { display: flex; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--t-bd-f0f0f0); }
.picker-img { width: 46px; height: 46px; border-radius: 6px; object-fit: cover; }
.picker-info { flex: 1; margin-left: 12px; }
.picker-name { font-size: 14px; color: var(--t-fg-1e1e1e); }
.picker-code { font-size: 11px; color: #999; margin-top: 4px; }
.picker-check { width: 20px; height: 20px; border: 1px solid #ccc; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #fff; font-size: 12px; }
.picker-check.on { background: #fbc72b; border-color: #fbc72b; }
.picker-empty { text-align: center; color: #999; font-size: 13px; padding: 30px 0; }
.picker-buy { display: flex; justify-content: space-between; align-items: center; padding: 12px 0; font-size: 13px; color: #666; cursor: pointer; }
.picker-buy-link { color: #e8a300; }
.picker-foot { display: flex; align-items: center; justify-content: space-between; padding-top: 12px; font-size: 14px; color: var(--t-fg-1e1e1e); }
.picker-ok { background: #fbc72b; color: #111; padding: 10px 26px; border-radius: 20px; font-weight: 600; cursor: pointer; }
.picker-ok.disabled { background: #e0e0e0; color: #999; }
.confirm { width: 82%; background: var(--t-bg-fff); border-radius: 14px; padding: 22px 20px 18px; margin: auto; }
.confirm-title { font-size: 17px; font-weight: 600; text-align: center; color: var(--t-fg-1e1e1e); }
.confirm-text { font-size: 14px; color: #666; line-height: 1.6; margin: 16px 0 20px; text-align: center; }
.confirm-btns { display: flex; gap: 12px; }
.confirm-cancel, .confirm-ok { flex: 1; height: 42px; border-radius: 21px; display: flex; align-items: center; justify-content: center; font-size: 14px; cursor: pointer; }
.confirm-cancel { background: var(--t-bg-f1f0f0); color: var(--t-fg-4a4a4a); }
.confirm-ok { background: #fbc72b; color: #111; font-weight: 600; }
.toast { position: fixed; left: 50%; top: 40%; transform: translate(-50%, -50%); background: rgba(0,0,0,.85); color: #fff; font-size: 14px; padding: 10px 18px; border-radius: 6px; z-index: 99; }
</style>
