/**
 * 全民抽签「千图慢牛首发购」权益校验
 * 原站规则（见 docs/08）：中签获 1 次首发购权益，中签后前往首页发售付款，超时关闭权益。
 * 中签状态用 localStorage 持久化，供抽签页 → 商品详情 → 下单页跨页面共享。
 *
 * 说明：原站「非中签用户点购买」的拦截界面与超时截止时间未实测到，
 * 这里按规则文案合理补齐；状态由演示开关（win / expired）控制，不改默认抽签行为。
 */
const ENTITLE_KEY = 'kezhi_draw_entitlement'

// 抽签专属首发商品（本项目即首页发售卡片的 Q版神龙）
export const DRAW_GOODS = [{ id: 54, batchId: '4' }]

export function isDrawGoods(id, batchId) {
  return DRAW_GOODS.some(
    (g) => String(g.id) === String(id) && String(g.batchId) === String(batchId)
  )
}

function read() {
  try {
    const s = JSON.parse(localStorage.getItem(ENTITLE_KEY) || 'null')
    return s && typeof s === 'object' ? s : null
  } catch (e) {
    return null
  }
}

function write(s) {
  try {
    localStorage.setItem(ENTITLE_KEY, JSON.stringify(s))
  } catch (e) { /* ignore */ }
}

/** 授予中签权益（win=1 演示，或接口返回 status=1） */
export function grantEntitlement({ expired = false } = {}) {
  write({ won: true, purchased: false, expired: !!expired, grantedAt: Date.now() })
}

export function clearEntitlement() {
  try { localStorage.removeItem(ENTITLE_KEY) } catch (e) { /* ignore */ }
}

/** 是否已授予中签权益 */
export function hasEntitlement() {
  const e = read()
  return !!(e && e.won)
}

/**
 * 校验购买资格
 * @returns {{ ok: boolean, reason?: string }}
 */
export function checkEntitlement(id, batchId) {
  // 非抽签商品正常购买，不做拦截
  if (!isDrawGoods(id, batchId)) return { ok: true }

  const e = read()
  if (!e || !e.won) return { ok: false, reason: '仅中签用户可购买' }
  if (e.expired) return { ok: false, reason: '购买权益已关闭，请关注下期活动' }
  if (e.purchased) return { ok: false, reason: '您的首发购权益已使用' }
  return { ok: true }
}

/** 下单成功后消费权益（单账号最多中签 1 次 → 仅 1 次购买） */
export function consumeEntitlement(id, batchId) {
  if (!isDrawGoods(id, batchId)) return
  const e = read()
  if (e && e.won) write({ ...e, purchased: true })
}
