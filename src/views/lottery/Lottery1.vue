<template>
  <div class="lp-page">
    <!-- 整页背景（原站 static/images/notice/bg.png） -->
    <img class="lp-bg" src="@/assets/images/draw/page-bg.png" alt="" />

    <!-- 顶部固定头：返回 / 幸运抽奖 / 规则·记录。滚动>8 变白底黑字 -->
    <div class="lp-header" :class="{ 'is-sticky': sticky }">
      <div class="lp-back" @click="goBack">
        <svg viewBox="0 0 24 24" width="18" height="20" fill="none" :stroke="sticky ? '#56228a' : '#fff'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4L7 12l8 8" /></svg>
      </div>
      <div class="lp-title">幸运抽奖</div>
      <div class="lp-links">
        <span class="lp-link" @click="openRule">规则</span>
        <span class="lp-link" @click="openRecord">记录</span>
      </div>
    </div>

    <div class="lp-scroll" @scroll="onScroll">
      <div class="lp-inner">
        <div class="lp-header-space"></div>

        <!-- 老虎机整机图（去球底图 machine_empty.png + 独立精灵球按原图位置叠加 + 动画） -->
        <div class="lp-machine" :class="{ 'is-spinning': spinning }">
          <!-- 标题原为图片内白字，白底改版后改为 DOM 文字（白字+深色描边，白底也清晰） -->
          <div class="lp-machine-title">抽奖 活动</div>
          <img class="lp-machine-img" src="@/assets/images/draw/machine_empty.png" alt="抽奖活动" />
          <!-- 机器浅蓝显示屏：显示剩余抽奖次数 -->
          <div class="lp-remain">剩余抽奖次数：<span class="lp-remain-num">{{ remainCount }}</span> 次</div>
          <!-- 15 个独立精灵球，按原图坐标定位，逐个浮动动画 -->
          <img
            v-for="ball in balls"
            :key="ball.src"
            class="lp-ball"
            :src="ball.src"
            alt=""
            :style="{
              left: ball.left + '%',
              top: ball.top + '%',
              '--bdel': ball.delay,
              '--fy1': ball.fy1, '--fr1': ball.fr1,
              '--fy2': ball.fy2, '--fr2': ball.fr2,
              '--fy3': ball.fy3, '--fr3': ball.fr3,
              '--fy4': ball.fy4, '--fr4': ball.fr4,
              '--fdur': ball.fdur, '--fdel': ball.fdel,
            }"
          />
          <!-- 两个金色按钮，浮在机身底部 -->
          <div class="lp-actions">
            <img class="lp-action-btn" src="@/assets/images/draw/btn-draw1.png" alt="抽1次" @click="onDraw(1)" />
            <img class="lp-action-btn" src="@/assets/images/draw/btn-draw5.png" alt="抽5次" @click="onDraw(5)" />
          </div>
        </div>

        <!-- 奖品列表卡片 -->
        <div class="lp-card">
          <div class="lp-card-head">
            <span class="lp-star">✦</span><span class="lp-card-title">奖品列表</span><span class="lp-star">✦</span>
          </div>
          <div class="lp-card-body">
            <div v-if="!prizes.length" class="lp-empty">暂无奖品信息</div>
            <div v-else class="lp-prize-grid">
              <div v-for="p in prizes" :key="p.id" class="lp-prize-item">
                <div class="lp-prize-cover"><img :src="p.cover" alt="" /></div>
                <div class="lp-prize-name">{{ p.name }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 活动规则弹窗：真实规则说明（不再显示"活动尚未开始"提示） -->
    <div v-if="showRule" class="lp-mask" @click.self="showRule = false">
      <div class="lp-dialog lp-dialog-rule">
        <div class="lp-dialog-content">
          <img class="lp-dialog-close" src="@/assets/images/draw/close.png" alt="关闭" @click="showRule = false" />
          <div class="lp-rule-title">活动规则</div>
          <div class="lp-rule-box">
            <div v-for="(item, i) in ruleItems" :key="i" class="lp-rule-row">
              <span class="lp-rule-idx">{{ i + 1 }}.</span><span class="lp-rule-line">{{ item }}</span>
            </div>
          </div>
          <div class="lp-dialog-btn" @click="showRule = false">我知道了</div>
        </div>
      </div>
    </div>

    <!-- 抽奖记录弹窗：样式与中奖弹窗完全一致 -->
    <div v-if="showRecord" class="lp-mask" @click.self="showRecord = false">
      <div class="lp-dialog lp-dialog-win lp-dialog-record">
        <div class="lp-dialog-content">
          <img class="lp-dialog-close" src="@/assets/images/draw/close.png" alt="关闭" @click="showRecord = false" />
          <div class="lp-win-head">
            <div class="lp-win-gift"><img src="@/assets/images/draw/gift.png" alt="" /></div>
            <img class="lp-dialog-mtitle" src="@/assets/images/draw/mtitle.png" alt="恭喜获得以下奖品" />
          </div>
          <div class="lp-record-empty">暂无抽奖记录</div>
          <div class="lp-record-btn" @click="showRecord = false">我知道了</div>
        </div>
      </div>
    </div>

    <!-- 去继续抽奖弹窗（中奖后，活动未开始时用不到，保留结构） -->
    <div v-if="showWin" class="lp-mask" @click.self="showWin = false">
      <div class="lp-dialog lp-dialog-win">
        <div class="lp-dialog-content">
          <img class="lp-dialog-close" src="@/assets/images/draw/close.png" alt="关闭" @click="showWin = false" />
          <div class="lp-win-head">
            <div class="lp-win-gift"><img src="@/assets/images/draw/gift.png" alt="" /></div>
            <img class="lp-dialog-mtitle" src="@/assets/images/draw/mtitle.png" alt="恭喜获得以下奖品" />
          </div>
          <div class="lp-win-prizes">
            <div v-for="p in winPrizes" :key="p.id" class="lp-win-item">
              <img :src="p.cover" alt="" /><span>{{ p.name }}</span>
            </div>
          </div>
          <div class="lp-goon" @click="showWin = false"><img src="@/assets/images/draw/goon.png" alt="继续抽奖" /></div>
        </div>
      </div>
    </div>

    <div v-if="toast" class="lp-toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

// 自动收集 15 个独立精灵球（按 ball_01..15 文件名排序，即原图上→下、左→右顺序）
const ballModules = import.meta.glob('../../assets/images/draw/balls/ball_*.png', { eager: true, import: 'default' })
const ballUrls = Object.keys(ballModules)
  .sort()
  .filter(k => !k.includes('_all_balls'))
  .map(k => ballModules[k])

// 每个球在原图 machine.png(1154x1280) 的圆心，换算为相对机器的百分比左上角
const ballPos = [
  [15.295, 39.258], [25.433, 39.570], [36.179, 38.477], [46.144, 40.039], [56.196, 39.414], [67.288, 39.102], [77.340, 38.945],
  [10.182, 46.445], [20.147, 47.852], [30.113, 47.383], [40.251, 48.242], [50.477, 48.164], [60.615, 46.992], [68.674, 47.617], [77.946, 46.445],
]
// 为每个球生成乱飞动画的随机参数（位移/旋转/时长/延迟错开，制造无固定轨迹的乱飞感）
const rnd = (min, max) => min + Math.random() * (max - min)
const balls = ballUrls.map((src, i) => ({
  src,
  left: ballPos[i]?.[0] ?? 0,
  top: ballPos[i]?.[1] ?? 0,
  // 平时浮动随机延迟（不按索引顺序，彻底打乱节奏）
  delay: rnd(0, 2.2).toFixed(2) + 's',
  // 上下跳动参数：4 组随机上下位移（幅度大），每球独立制造不规则节奏
  fy1: rnd(-34, 20).toFixed(1) + '%', fr1: rnd(-18, 18).toFixed(0) + 'deg',
  fy2: rnd(-34, 20).toFixed(1) + '%', fr2: rnd(-18, 18).toFixed(0) + 'deg',
  fy3: rnd(-34, 20).toFixed(1) + '%', fr3: rnd(-18, 18).toFixed(0) + 'deg',
  fy4: rnd(-34, 20).toFixed(1) + '%', fr4: rnd(-18, 18).toFixed(0) + 'deg',
  fdur: rnd(0.3, 0.6).toFixed(2) + 's',
  fdel: rnd(0, 0.35).toFixed(2) + 's',
}))

const router = useRouter()
// 剩余抽奖次数（演示数据）
const remainCount = ref(10)
const sticky = ref(false)
const showRule = ref(false)
const showRecord = ref(false)
const showWin = ref(false)
const spinning = ref(false)
const toast = ref('')
let toastTimer = null
let spinTimer = null

// 奖品列表：用本地精灵球资源展示奖品信息（演示数据）
const prizeNames = ['粉色精灵球', '蓝色精灵球', '橙色精灵球', '蓝色精灵球', '橙色精灵球', '黄色精灵球']
const prizes = ref(prizeNames.map((name, i) => ({ id: i + 1, name, cover: ballUrls[i % ballUrls.length] })))
const records = ref([])
const winPrizes = ref([])
// 活动规则文案：原站接口活动未开始、正文返回空，以下为合理演示文案（不涉及具体概率/奖池数字）
const ruleItems = [
  '活动时间：以页面公示为准，活动期间用户可参与幸运抽奖。',
  '参与方式：点击「抽1次」或「抽5次」按钮，消耗对应抽奖次数进行抽奖。',
  '奖品设置：奖池内含精灵球等虚拟藏品，具体奖品以页面展示为准。',
  '中奖规则：每次抽奖独立随机，中奖结果实时公示，奖品自动发放至账户。',
  '奖品发放：中奖藏品可在「我的藏品」中查看，虚拟奖品不支持折现。',
  '注意事项：严禁使用违规手段参与活动，主办方有权取消异常获奖资格。',
]

function onScroll(e) {
  sticky.value = (e.target.scrollTop || 0) > 8
}
function goBack() { router.back() }
function openRule() { showRule.value = true }
function openRecord() { showRecord.value = true }
function onDraw(n) {
  if (spinning.value) return
  // 剩余次数不足则拦截
  if (remainCount.value < n) {
    showToast('抽奖次数不足')
    return
  }
  // 扣减次数（抽1次扣1，抽5次扣5）
  remainCount.value -= n
  // 中奖弹窗先收起，球开始在框内乱飞
  showWin.value = false
  spinning.value = true
  clearTimeout(spinTimer)
  spinTimer = setTimeout(() => {
    // 2.5 秒后停止乱飞，弹出中奖弹窗
    spinning.value = false
    // 按抽取次数给对应数量的奖品：抽1次给1个，抽5次给5个
    winPrizes.value = Array.from({ length: n }, (_, idx) => ({
      id: idx + 1,
      cover: ballUrls[Math.floor(Math.random() * ballUrls.length)],
      name: '幸运精灵球',
    }))
    showWin.value = true
  }, 2500)
}
function showToast(msg) {
  toast.value = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toast.value = '' }, 2000)
}
</script>

<style scoped>
/* 基准：原站截图 414x896。整页相对定位，内容可滚动 */
.lp-page { position: relative; width: 100%; min-height: 100vh; overflow: hidden; background: #56228a; color: #fff; }
.lp-bg { position: fixed; left: 0; top: 0; width: 100%; height: 100%; object-fit: cover; z-index: 0; }

/* 顶部固定头 414x47 */
.lp-header { position: fixed; left: 0; top: 0; width: 100%; height: 47px; z-index: 20; display: flex; align-items: center; justify-content: space-between; padding: 0 17px 0 17px; box-sizing: border-box; transition: background .2s ease, color .2s ease; }
.lp-header.is-sticky { background: rgba(255,255,255,.96); }
.lp-back { width: 35px; height: 35px; border-radius: 50%; background: rgba(255,255,255,.15); display: flex; align-items: center; justify-content: center; }
.lp-header.is-sticky .lp-back { background: rgba(0,0,0,.06); }
.lp-title { position: absolute; left: 50%; top: 14px; transform: translateX(-50%); font-size: 17px; font-weight: 600; color: #fff; line-height: 24px; white-space: nowrap; }
.lp-header.is-sticky .lp-title { color: #56228a; }
.lp-links { display: flex; align-items: center; gap: 20px; }
.lp-link { font-size: 14px; color: rgba(255,255,255,.92); line-height: 20px; }
.lp-header.is-sticky .lp-link { color: #56228a; }

/* 滚动容器 */
.lp-scroll { position: relative; z-index: 2; height: 100vh; overflow-y: auto; -webkit-overflow-scrolling: touch; }
.lp-inner { position: relative; }
/* 原站 header-space 占位 136 但机器图 margin-top:-148% 覆盖上来，机器实际 @y55 */
.lp-header-space { height: 55px; }

/* 老虎机：原站 machine-section 384x432 @15,55；machine-img 384x426 */
.lp-machine { position: relative; width: 92.75%; margin: 0 auto; }
.lp-machine-img { display: block; width: 100%; height: auto; }
/* 标题：替代机器图内被清除的白字，白字+深色描边在白底/红底都清晰 */
.lp-machine-title {
  position: absolute;
  z-index: 2;
  left: 50%;
  top: 1.1%;
  transform: translateX(-50%);
  margin: 0;
  font-size: 10.3vw;
  font-weight: 900;
  letter-spacing: .06em;
  white-space: nowrap;
  color: #fff;
  -webkit-text-stroke: 3px #2b3a8f;
  paint-order: stroke fill;
  text-shadow: 0 3px 0 #1d2a6b, 0 5px 8px rgba(0,0,0,.25);
}
/* 机器浅蓝显示屏里的剩余次数文字：胶囊原图 x200~942(17%~82%) y850~942(66%~73.6%) */
.lp-remain {
  position: absolute;
  z-index: 2;
  left: 17%;
  right: 18%;
  top: 66.4%;
  height: 7.2%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3.6vw;
  font-weight: 600;
  letter-spacing: .5px;
  color: #2c6fb5;
  text-shadow: 0 1px 0 rgba(255,255,255,.8);
  pointer-events: none;
}
.lp-remain-num { font-weight: 800; color: #e8632a; margin: 0 2px; }
/* 独立精灵球：按原图坐标绝对定位，宽度=121/1154，正方形，逐个浮动 */
.lp-ball {
  position: absolute;
  width: 10.485%;
  aspect-ratio: 1 / 1;
  height: auto;
  object-fit: contain;
  pointer-events: none;
  transform-origin: center center;
  animation: lpFloat 2.2s ease-in-out var(--bdel, 0s) infinite;
  filter: drop-shadow(0 2px 2px rgba(0,60,120,.18));
  z-index: 1;
}
/* 平时：轻微上下浮动 */
@keyframes lpFloat {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-4%) scale(1.03); }
}
/* 点击抽奖：球在框内上下不规则跳动（每球独立随机幅度，只垂直位移） */
.lp-machine.is-spinning .lp-ball {
  animation: lpFly var(--fdur, 0.45s) ease-in-out var(--fdel, 0s) infinite;
  z-index: 2;
}
@keyframes lpFly {
  0%   { transform: translateY(0) rotate(0deg) scale(1.08); }
  25%  { transform: translateY(var(--fy1, -20%)) rotate(var(--fr1, 10deg)) scale(1.1); }
  50%  { transform: translateY(var(--fy2, 10%)) rotate(var(--fr2, -10deg)) scale(1.05); }
  75%  { transform: translateY(var(--fy3, -16%)) rotate(var(--fr3, 8deg)) scale(1.12); }
  100% { transform: translateY(var(--fy4, 12%)) rotate(var(--fr4, -8deg)) scale(1.08); }
}
/* 按钮在原站 @61/213,387（相对页面），换算到 machine 内：底部区域 */
.lp-actions { position: absolute; left: 12%; right: 12%; bottom: 8%; display: flex; align-items: center; justify-content: center; gap: 20px; z-index: 3; }
.lp-action-btn { flex: 1; width: 0; height: auto; display: block; cursor: pointer; }

/* 奖品列表卡片：原站 384x381 @15,498，圆角13；标题条橙色渐变 */
/* 原站卡片 @y498：机器图底 55+426=481，间隔约 17px */
.lp-card { position: relative; width: 92.75%; margin: 17px auto 24px; background: #fff8ee; border-radius: 13px; overflow: hidden; box-shadow: 0 8px 24px rgba(160,20,10,.12); }
.lp-card-head { height: 44px; display: flex; align-items: center; justify-content: center; gap: 8px; background: linear-gradient(90deg, #ffb14a, #ff7a2e 50%, #ffb14a); }
.lp-star { font-size: 11px; color: rgba(255,255,255,.9); }
.lp-card-title { font-size: 16px; font-weight: 800; color: #fff; letter-spacing: 1px; }
.lp-card-body { padding: 12px; box-sizing: border-box; }
.lp-empty { height: 298px; display: flex; align-items: center; justify-content: center; font-size: 13px; color: #d9b08a; }
.lp-prize-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.lp-prize-item { background: #fff; border-radius: 8px; overflow: hidden; text-align: center; }
.lp-prize-cover { aspect-ratio: 1; background: #f6efe6; display: flex; align-items: center; justify-content: center; }
.lp-prize-cover img { width: 88%; height: 88%; object-fit: contain; }
.lp-prize-name { font-size: 10px; color: #666; padding: 4px 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

/* 弹窗：遮罩 rgba(0,0,0,.6)；内容米黄渐变 223deg，圆角35 */
.lp-mask { position: fixed; inset: 0; z-index: 50; background: rgba(0,0,0,.6); display: flex; align-items: center; justify-content: center; }
.lp-dialog { width: 90%; max-width: 373px; position: relative; }
.lp-dialog-top { position: relative; height: 155px; display: flex; align-items: center; justify-content: center; }
.lp-dialog-icon { width: 166px; height: 149px; }
.lp-dialog-icon img { width: 100%; height: 100%; object-fit: contain; }
.lp-dialog-close { position: absolute; right: 0; top: 20px; width: 38px; height: 36px; cursor: pointer; }
.lp-dialog-content { background: linear-gradient(223deg, #fad28e, #faf3da 19%); border-radius: 35px; padding: 20px 16px 24px; box-shadow: 0 0 60px rgba(249,189,79,.6); box-sizing: border-box; }
.lp-dialog-mtitle { display: block; width: 231px; max-width: 100%; height: auto; margin: 0 auto 16px; }
.lp-rule-text { min-height: 120px; font-size: 14px; color: #666; line-height: 1.7; text-align: center; }
.lp-dialog-btn { width: 100%; height: 44px; line-height: 44px; text-align: center; border-radius: 22px; background: linear-gradient(135deg, #ff6b4a, #e83328); color: #fff; font-size: 15px; font-weight: 700; }
.lp-win-prizes { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; min-height: 120px; }
.lp-win-item { width: 90px; font-size: 12px; color: #666; text-align: center; }
.lp-win-item img { width: 90px; height: 90px; object-fit: contain; }
.lp-goon { margin: 16px auto 0; width: 60%; cursor: pointer; }
.lp-goon img { width: 100%; display: block; }

/* 记录弹窗：整体复用中奖弹窗样式，仅中间空态与底部按钮不同 */
.lp-record-empty { min-height: 120px; display: flex; align-items: center; justify-content: center; font-size: 14px; color: #9a805f; }
.lp-record-btn { width: 48%; height: 40px; line-height: 40px; margin: 4px auto 0; text-align: center; border-radius: 20px; background: linear-gradient(135deg, #ff6b4a, #e83328); color: #fff; font-size: 15px; font-weight: 700; cursor: pointer; box-shadow: 0 4px 12px rgba(232,51,40,.28); }

/* 规则弹窗：标题用文字（不再用"恭喜获得以下奖品"图），规则条目可滚动 */
.lp-dialog-rule { width: 90%; max-width: 373px; }
.lp-dialog-rule .lp-dialog-content { padding: 22px 18px 24px; position: relative; }
.lp-dialog-rule .lp-dialog-close { position: absolute; right: 8px; top: 8px; width: 30px; height: 28px; }
.lp-rule-title { text-align: center; font-size: 20px; font-weight: 800; color: #b8400e; margin: 2px 0 14px; }
.lp-rule-box { background: rgba(255,255,255,.55); border-radius: 14px; padding: 12px 14px; min-height: 150px; max-height: 46vh; overflow-y: auto; box-sizing: border-box; }
.lp-rule-row { display: flex; gap: 6px; margin-bottom: 10px; }
.lp-rule-row:last-child { margin-bottom: 0; }
.lp-rule-idx { flex: 0 0 auto; font-size: 13px; font-weight: 700; color: #e8632a; line-height: 1.6; }
.lp-rule-line { font-size: 13px; color: #6b5238; line-height: 1.6; text-align: left; }

/* 中奖弹窗：整体缩小 + 奖品规整网格（礼盒移入卡片内部） */
.lp-dialog-win { width: 82%; max-width: 300px; }
.lp-dialog-win .lp-dialog-content { border-radius: 26px; padding: 22px 12px 18px; position: relative; }
.lp-dialog-win .lp-dialog-close { position: absolute; right: 8px; top: 8px; width: 30px; height: 28px; }
.lp-win-gift { display: flex; justify-content: center; margin: 0 auto 6px; }
.lp-win-gift img { width: 96px; height: 86px; object-fit: contain; }
/* 中奖弹窗：礼盒 + 标题一排，礼盒在左、缩小 */
.lp-dialog-win .lp-win-head { display: flex; align-items: center; justify-content: center; gap: 4px; margin-bottom: 12px; }
.lp-dialog-win .lp-win-gift { margin: 0; flex: 0 0 auto; }
.lp-dialog-win .lp-win-gift img { width: 46px; height: 42px; }
.lp-dialog-win .lp-dialog-mtitle { width: 190px; margin-bottom: 0; }
/* 奖品：flex 居中，5 个自然排成 3+2 且每行居中，1 个也居中 */
.lp-dialog-win .lp-win-prizes {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 6px;
  min-height: 0;
  padding: 4px 8px;
}
.lp-dialog-win .lp-win-item { flex: 0 0 30%; width: 30%; font-size: 11px; line-height: 16px; text-align: center; }
.lp-dialog-win .lp-win-item img { display: block; width: 62px; height: 62px; margin: 0 auto 2px; object-fit: contain; }
/* 继续抽奖文字缩小 */
.lp-dialog-win .lp-goon { width: 48%; margin-top: 12px; }

/* Toast */
.lp-toast { position: fixed; left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 100; background: rgba(0,0,0,.78); color: #fff; font-size: 14px; padding: 10px 18px; border-radius: 6px; white-space: nowrap; }
</style>
