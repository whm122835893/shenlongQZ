import bannerImg from '../assets/images/banner_home.jpg'
import youlongCompound from '../assets/images/compound/youlong.jpg'
import guihuaCompound from '../assets/images/compound/guihua_result.jpg'
import longdanImg from '../assets/images/compound/longdan.jpg'
import goodsQbanlong from '../assets/images/goods_qbanlong.jpg'
import mktFenghuang from '../assets/images/market/goods_fenghuang.jpg'
import mktXiaoxiaoshenlong from '../assets/images/market/goods_xiaoxiaoshenlong.jpg'
import mktJinlong from '../assets/images/market/goods_jinlong.jpg'
import mktFeilong from '../assets/images/market/goods_feilong.jpg'
import mktYifeichongtian from '../assets/images/market/goods_yifeichongtian.jpg'
import mktLongzhilei from '../assets/images/market/goods_longzhilei.jpg'
import colKungfu from '../assets/images/assets/col_kungfu.jpg'
import colWukong from '../assets/images/assets/col_wukong.png'
import colRuixue from '../assets/images/assets/col_ruixue.png'
import publisherAvatar from '../assets/images/product/publisher_logo.png'
import kingkong1 from '../assets/images/home/index1.png'
import kingkong2 from '../assets/images/home/index2.png'
import kingkong3 from '../assets/images/home/index3.png'
import kingkong4 from '../assets/images/home/index4.png'
import kingkong5 from '../assets/images/home/index5.png'
import kingkong6 from '../assets/images/home/kingkong_fengyu.png'
import { GOODS_DETAIL, SELL_LISTS, DEAL_DATA, AFFICHE_LISTS, MARKET_DETAIL } from './marketDetailData.js'
import { GIFT_RECORDS } from './marketChainData.js'

/**
 * Mock 数据层：按原站 FastAdmin 响应结构（{code, msg, time, data}）返回
 * 本项目完全独立，不依赖原站任何接口
 * 数据值均来自原站 API 实测记录（见 docs/01-原站分析报告.md）
 */

const now = () => String(Math.floor(Date.now() / 1000))

/** 藏品实例数据（原站实测 getDetail + detail/ids/:id）
 *  2026功夫猫(id33) 的两个实例编号/持仓天数/链上标识来自原站抓包；
 *  悟空(id20)/瑞雪(id19) 原站已抓到持有数，但未逐条抓详情 → 用真实结构 + 模拟编号 [模拟] */
const COLLECTION_META = {
  33: { name: '寅虎', image: colKungfu, total_num: 550000, hash: '0x5db97c****' },
  20: { name: '申猴', image: colWukong, total_num: 30000, hash: '0x8ac31e****' },
  19: { name: '卯兔', image: colRuixue, total_num: 25000, hash: '0x7bd42f****' },
}
const COLLECTION_INSTANCES = {
  33: [
    { id: 856306, code: 26476, rz: 169130, day: 6 },
    { id: 867462, code: 37632, rz: 169131, day: 6 },
  ],
  20: [
    { id: 900201, code: 10203, rz: 20301, day: 12 },
    { id: 900202, code: 10204, rz: 20302, day: 11 },
  ],
  19: [
    { id: 900190, code: 19001, rz: 19011, day: 20 },
  ],
}

/** 个人资料本地持久化（无后端，模拟服务端落库；改完刷新仍在） */
const PROFILE_KEY = 'app_profile'
function getSavedProfile() {
  try { return JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}') } catch { return {} }
}
/** 合成记录本地持久化（模拟服务端落库，结果页按 recordId 读取） */
const SYNTH_RECORDS_KEY = 'app_synth_records'
function getSynthRecords() {
  try { return JSON.parse(localStorage.getItem(SYNTH_RECORDS_KEY) || '[]') } catch { return [] }
}
function saveSynthRecord(rec) {
  const list = getSynthRecords()
  list.unshift(rec)
  localStorage.setItem(SYNTH_RECORDS_KEY, JSON.stringify(list))
  return rec
}

/** 刷新后内存 token 映射会清空；有 token 即视为默认测试用户（模拟会话保持） */
function currentUser() {
  const token = (localStorage.getItem('token') || '').trim()
  let uid = mockDB.tokens[token]
  if (!uid && token) uid = mockDB.users[0].id
  return mockDB.users.find((u) => u.id === uid)
}

export const mockDB = {
  config: {
    appName: '神龙',
    appLogo: '/src/assets/images/app_logo.jpg',
    appBigLogo: '/src/assets/images/app_logo.jpg',
    app_version: '1.0.0',
    h5_domain: 'http://localhost:5173',
    h5_invite_url: 'http://localhost:5173/#/pages/login/register?a=1',
    isAgreement: '1',
    pay_time_limit: '300',
    default_pay_type: 'huifu',
    service_mobile: '待定',
    service_email: '待定',
    aboutus: '<br />',
    qq_team_num: '123456',
  },
  users: [
    {
      // 测试账号（与原站一致的行为：手机号 + 密码登录）
      id: 50051,
      username: '17587881293',
      nickname: 'SLVgfE3J',
      mobile: '17587881293',
      avatar: new URL('../assets/images/avatar_user.jpg', import.meta.url).href,
      password: 'whm981004',
      score: 0,
      inviter_code: 'K7WRSED',
    },
  ],
  tokens: {},
  /** 订单表（购买流程 Mock）
   *  预置 1 条原站实测订单记录：Q版神龙 / 已取消 / ¥19.90 / 2026-11-27 23:49:29，
   *  订单号脱敏后与原站一致（20261****12365），状态枚举 3=订单已取消 */
  orders: [
    {
      id: 175001,
      order_sn: '2026112712365',
      user_id: 50051,
      goods_name: 'Q版神龙',
      goods_cover_image: goodsQbanlong,
      series_id: 2,
      goods_id: 54,
      goods_type: 2,
      price: '19.90',
      num: 1,
      total_price: '19.90',
      pay_time: null,
      transaction_id: null,
      createtime: 1795794569,
      updatetime: 1795794569,
      deleted: 0,
      batch_id: 4,
      pay_scene: 'H5',
      pay_way: 'huifu',
      order_from: 1,
      order_type: 1,
      order_status: 3,
      pay_expire: 300,
    },
    /** 售出记录（sell_record：本账号作为卖方的成交记录） */
    {
      id: 176001,
      order_sn: '2026120309187',
      user_id: 50051,
      goods_name: '寅虎',
      goods_cover_image: colKungfu,
      series_id: 2,
      goods_id: 61,
      goods_type: 2,
      price: '39.90',
      num: 1,
      total_price: '39.90',
      pay_time: 1764568720,
      transaction_id: 'HX2026120309187092',
      createtime: 1764568720,
      updatetime: 1764568720,
      deleted: 0,
      batch_id: 4,
      pay_scene: 'H5',
      pay_way: 'huifu',
      order_from: 2,
      order_type: 2,
      order_status: 1,
      pay_expire: 300,
    },
    {
      id: 176002,
      order_sn: '2026112914033',
      user_id: 50051,
      goods_name: '申猴',
      goods_cover_image: colWukong,
      series_id: 2,
      goods_id: 62,
      goods_type: 2,
      price: '29.90',
      num: 1,
      total_price: '29.90',
      pay_time: 1764225600,
      transaction_id: 'HX2026112914033865',
      createtime: 1764225600,
      updatetime: 1764225600,
      deleted: 0,
      batch_id: 4,
      pay_scene: 'H5',
      pay_way: 'huifu',
      order_from: 2,
      order_type: 2,
      order_status: 1,
      pay_expire: 300,
    },
  ],
  orderSeq: 175866,
}

/** 按账号（用户名或手机号）查找用户 —— mock 登录接口内部使用 */
function findUserByAccount(account) {
  return mockDB.users.find((u) => u.username === account || u.mobile === account)
}

export function ok(msg, data) {
  return { code: 1, msg, time: now(), data }
}

export function fail(msg, data = null) {
  return { code: 0, msg, time: now(), data }
}

/** 全民抽签活动：本地持久化状态（模拟原站服务端），见 docs/08 */
const DRAW_STATE_KEY = 'kezhi_draw_state'
function readDrawState() {
  const def = { codes: [], remaining: 1, allCount: 26811, remainingInvited: 1 }
  try {
    const s = JSON.parse(localStorage.getItem(DRAW_STATE_KEY) || 'null')
    if (s && Array.isArray(s.codes)) return { ...def, ...s }
  } catch (e) { /* ignore */ }
  return def
}
function writeDrawState(st) {
  try { localStorage.setItem(DRAW_STATE_KEY, JSON.stringify(st)) } catch (e) { /* ignore */ }
}
const DRAW_RULE_HTML = '<p>抽签时间：2026年12月1日00:00~12月2日23:59:59</p>' +
  '<p>开奖时间：2026年12月3日12:00</p>' +
  '<p>购买时间：2026年12月3日14:00</p>' +
  '<p><b>详细规则如下：</b></p>' +
  '<p>所有注册实名且开通汇付钱包的用户即可免费参与<b>1次</b>抽签。</p>' +
  '<p>玩家每成功邀请<b>1位</b>好友注册完成实名认证即额外获得<b>1份</b>抽签资格，单账号无上限。</p>' +
  '<p>（抽签码越多，中奖概率越大，单账号最多可中签<b>1次</b>！）</p>' +
  '<p>中签用户即可获得<b>1次千图慢牛首发购</b>权益。</p>' +
  '<p>额外奖励：玩家每成功邀请<b>3位</b>有效用户即可获得<b>1份棠沐Dream藏品</b>。</p>'

/**
 * Mock 路由表：method + path -> handler(body, headers)
 */
export const mockRoutes = {
  'POST /api/user/login': (body) => {
    const { account, password } = body || {}
    if (!account || !password) return fail('请输入账号和密码')
    const user = findUserByAccount(account)
    if (!user) return fail('账号不存在')
    if (user.password !== password) return fail('密码错误')
    const token = crypto.randomUUID()
    mockDB.tokens[token] = user.id
    const { password: _pwd, ...userinfo } = user
    return ok('登录成功', {
      userinfo: {
        ...userinfo,
        user_wx: null,
        user_qq: null,
        user_phone: null,
        huifu_service_charge: 1,
        yao_count: 0,
        transfer_permission: 0,
        transfer_permission_level: 1,
        token,
        user_id: String(user.id),
        expiretime: Math.floor(Date.now() / 1000) + 30 * 86400,
        expires_in: 2592000,
        is_exist: 1,
      },
    })
  },

  'POST /api/user/getUserInfo': (body, headers) => {
    const user = currentUser()
    if (!user) return fail('请先登录', { code: 401 })
    const { password: _pwd, ...userinfo } = user
    // 应用本地改过的昵称/头像（原站是服务端保存，这里用 localStorage 模拟）
    const saved = getSavedProfile()
    if (saved.nickname) userinfo.nickname = saved.nickname
    if (saved.avatar) userinfo.avatar = saved.avatar
    // 同时平铺到 data 顶层，兼容按原站 data=用户对象读取的页面（Info/My）
    return ok('用户信息', { ...userinfo, userinfo })
  },

  /** 售出记录（本账号作为卖方的成交记录，对齐 Reality Box 资产页「售出记录」入口） */
  'POST /api/user/sellRecord': (body, headers) => {
    const user = currentUser()
    if (!user) return fail('请先登录', { code: 401 })
    const rows = mockDB.orders
      .filter((o) => o.user_id === user.id && o.order_type === 2)
      .map((o) => ({
        id: o.id,
        order_sn: o.order_sn,
        goods_name: o.goods_name,
        goods_cover_image: o.goods_cover_image,
        price: o.price,
        num: o.num,
        total_price: o.total_price,
        createtime: o.createtime,
        order_status: o.order_status,
      }))
    return ok('售出记录', { list: { data: rows, total: rows.length }, total_price: rows.reduce((a, o) => a + Number(o.total_price || 0), 0).toFixed(2) })
  },

  /** 修改个人资料（原站实测 POST /api/user/profile，body {nickname?/avatar?}） */
  'POST /api/user/profile': (body, headers) => {
    const user = currentUser()
    if (!user) return fail('请先登录', { code: 401 })
    const saved = getSavedProfile()
    if (body && typeof body.nickname === 'string') {
      const nick = body.nickname.trim()
      if (!nick) return fail('昵称不能为空')
      saved.nickname = nick
      user.nickname = nick
    }
    if (body && typeof body.avatar === 'string' && body.avatar) {
      saved.avatar = body.avatar
      user.avatar = body.avatar
    }
    localStorage.setItem(PROFILE_KEY, JSON.stringify(saved))
    return ok('操作成功', null)
  },

  'POST /api/index/getConfig': () => ok('基本配置', mockDB.config),

  /** 首页轮播图（原站实测：type=1，返回 1 条红色主视觉 banner） */
  'POST /api/banner/show/getBanner': () => ok('banner列表', {
    total: 1, per_page: 15, current_page: 1, last_page: 1,
    data: [{ id: 1, image: bannerImg, url: '', url_type: 1, is_show: 1 }],
  }),

  /** 相关公告（原站实测 /api/index/afficheList，search=藏品名，按名返回该藏品的公告） */
  'POST /api/index/afficheList': (body) => {
    const search = (body.search || '').trim()
    const d = search ? AFFICHE_LISTS[search] : null
    if (d) return ok('公告列表', d)
    return ok('公告列表', {
      total: 36, per_page: 15, current_page: 1, last_page: 3,
      data: [
      { id: 41, image: '', title: '【彪子文创限价公告】《金龙现世》提升寄售限价！', createtime: 1795779993, type: '1', url: '', affiche_type: '限价公告' },
      { id: 40, image: '', title: '【彪子文创限价公告】《飞龙在天》提升寄售限价！', createtime: 1795779964, type: '1', url: '', affiche_type: '限价公告' },
      { id: 39, image: '', title: '【彪子文创活动公告】《小小神龙》赋能空投活动！', createtime: 1795779905, type: '1', url: '', affiche_type: '活动公告' },
      { id: 38, image: '', title: '【彪子文创限价公告】《小小神龙》提升寄售限价！', createtime: 1795777583, type: '1', url: '', affiche_type: '限价公告' },
      { id: 37, image: '', title: '【彪子文创活动公告】古典神话首发藏品《盘古开天》上新！', createtime: 1795777551, type: '1', url: '', affiche_type: '活动公告' },
      { id: 35, image: '', title: '【彪子文创限价公告】《金龙现世》提升寄售限价！', createtime: 1795775147, type: '1', url: '', affiche_type: '限价公告' },
      { id: 34, image: '', title: '【彪子文创寄售公告】《凤凰》开启寄售！', createtime: 1795775013, type: '1', url: '', affiche_type: '寄售公告' },
      { id: 33, image: '', title: '【彪子文创活动公告】《凤凰》合成活动来袭！（提前结束告）', createtime: 1795774958, type: '1', url: '', affiche_type: '活动公告' },
      { id: 31, image: '', title: '【彪子文创活动公告】《暴富有道》合成活动来袭！', createtime: 1795773669, type: '1', url: '', affiche_type: '活动公告' },
      { id: 30, image: '', title: '【彪子文创限价公告】《一飞冲天》提升寄售限价！', createtime: 1795773451, type: '1', url: '', affiche_type: '限价公告' },
      { id: 28, image: '', title: '【彪子文创活动公告】《神秘卡片》赋能空投活动！', createtime: 1795772058, type: '1', url: '', affiche_type: '活动公告' },
      { id: 27, image: '', title: '【彪子文创寄售公告】《金龙现世》开启寄售！（时间调整）', createtime: 1795771795, type: '1', url: '', affiche_type: '寄售公告' },
      { id: 26, image: '', title: '【彪子文创寄售公告】《金龙现世》开启寄售！', createtime: 1795768216, type: '1', url: '', affiche_type: '寄售公告' },
      { id: 25, image: '', title: '【彪子文创活动公告】《凤凰》合成活动来袭！', createtime: 1795767881, type: '1', url: '', affiche_type: '活动公告' },
      { id: 24, image: '', title: '【彪子文创寄售公告】《小小神龙》开启寄售！', createtime: 1795766166, type: '1', url: '', affiche_type: '寄售公告' },
      ],
    })
  },

  /** DIY 装修配置（金刚区菜单；原站实测 diypage/index） */
  'POST /addons/diypage/index': () => ok('success', [
    {
      id: 3037, type: 'menu', category: 'home', name: '菜单组', decorate_id: 2,
      content: JSON.stringify({
        name: '', style: 4,
        list: [
          { image: kingkong1, path: '/pages/compound/compound?thm=1', name: '活动入口', path_name: '', path_type: 2 },
          { image: kingkong5, path: '/pages/lottery/lottery?id=1', name: '抽奖转盘', path_name: '', path_type: 2 },
          { image: kingkong3, path: '/pages/invitation/invitation', name: '邀请好友', path_name: '', path_type: 2 },
          { image: kingkong4, path: '/pages/activity/draw?thm=3', name: '抽签', path_name: '', path_type: 2 },
          { image: kingkong2, path: '/pages/sign/index', name: '每日签到', path_name: '', path_type: 2 },
          { image: kingkong6, path: '/pages/shop/shop', name: '凤羽商城', path_name: '', path_type: 2 },
        ],
      }),
    },
  ]),

  /** 发售日历（首页商品列表数据源，原站实测 /api/box/blind_box/list，2026-11-27 当前在售） */
  'POST /api/box/blind_box/list': () => ok('发售日历', [
    {
      id: 54,
      name: '辰龙',
      listimg: goodsQbanlong,
      price: '19.90',
      main_image: goodsQbanlong,
      total_num: 50000,
      release_time: 1795782060,
      end_time: 1795845600,
      total_num_batch: 50000,
      release_date_time_text: '2026-11-27 22:00',
      createtime: 1795782157,
      type: 'collection',
      goods_type: '2',
      batch_id: '4',
      soldout: 0,
      fictitious_stock: 0,
      open_draw: 0,
      issuer_id: '0',
      flux: 0,
      total_num_show: 0,
      batch: { start_time: 1795788000, end_time: 1795845600, total_num: 50000, has_num: 1, purchase_quantity: 1 },
      publisher: { name: '彪子文创', company_logo: '' },
      sale_status_text: 0,
      release_time_text: 0,
      release_time_date_text: '2026-11-27 22:00:00',
    },
  ]),

  /** 合成主题（首页「精彩活动」+ 合成中心页数据源，原站实测 /api/synthesis/themeinfo，
      2026-11-28 当前为《辰龙》两场活动倒计时中，real_start/end_time 为毫秒时间戳） */
  'POST /api/synthesis/themeinfo': () => ok('successfully !!!', {
    id: 1, types: 1, name: '1', image: '1', rule_text: '1',
    play: [
      {
        id: 6,
        title: '《辰龙》合成活动！（一）',
        image: youlongCompound,
        start_time: 1795838400000,
        end_time: 1795842000000,
        activity_id: 1,
        description: '《辰龙》合成活动！（一）',
        is_auto: 0, is_delay: 0, is_advance: 0, advance_date: 0, delay_date: 0,
        real_start_time: 1795838400000,
        real_end_time: 1795842000000,
        stock: 1,
        classify: 'regular',
        type: '10',
      },
      {
        id: 7,
        title: '《辰龙》合成活动！（二）',
        image: youlongCompound,
        start_time: 1795838400000,
        end_time: 1795842000000,
        activity_id: 1,
        description: '《辰龙》合成活动！（二）',
        is_auto: 0, is_delay: 0, is_advance: 0, advance_date: 0, delay_date: 0,
        real_start_time: 1795838400000,
        real_end_time: 1795842000000,
        stock: 1,
        classify: 'regular',
        type: '10',
      },
      {
        // 卯兔合成活动（原站实测 id=23，2026-11-30 12:00-13:00；
        // 时间用相对当前动态生成，保证演示时始终「进行中」）
        id: 23,
        title: '《卯兔》合成活动！',
        image: guihuaCompound,
        start_time: Date.now() - 3600000,
        end_time: Date.now() + 86400000,
        activity_id: 1,
        description: '《卯兔》合成活动！',
        is_auto: 0, is_delay: 0, is_advance: 0, advance_date: 0, delay_date: 0,
        real_start_time: Date.now() - 3600000,
        real_end_time: Date.now() + 86400000,
        stock: 1,
        classify: 'regular',
        type: '10',
      },
      {
        // 分解活动（塞波岛活动中心「分解活动」tab，时间动态生成保证演示态）
        id: 31,
        title: '《辰龙》限定分解活动',
        image: youlongCompound,
        start_time: Date.now() - 3600000,
        end_time: Date.now() + 86400000,
        activity_id: 1,
        description: '《辰龙》限定分解活动',
        is_auto: 0, is_delay: 0, is_advance: 0, advance_date: 0, delay_date: 0,
        real_start_time: Date.now() - 3600000,
        real_end_time: Date.now() + 86400000,
        stock: 1,
        classify: 'decompose',
        type: '20',
      },
      {
        id: 32,
        title: '《卯兔》分解回馈活动',
        image: guihuaCompound,
        start_time: 1795838400000,
        end_time: 1795842000000,
        activity_id: 1,
        description: '《卯兔》分解回馈活动',
        is_auto: 0, is_delay: 0, is_advance: 0, advance_date: 0, delay_date: 0,
        real_start_time: 1795838400000,
        real_end_time: 1795842000000,
        stock: 1,
        classify: 'decompose',
        type: '20',
      },
      {
        // 置换活动（塞波岛活动中心「置换活动」tab）
        id: 41,
        title: '生肖系列置换活动',
        image: youlongCompound,
        start_time: Date.now() - 3600000,
        end_time: Date.now() + 86400000 * 3,
        activity_id: 1,
        description: '生肖系列置换活动',
        is_auto: 0, is_delay: 0, is_advance: 0, advance_date: 0, delay_date: 0,
        real_start_time: Date.now() - 3600000,
        real_end_time: Date.now() + 86400000 * 3,
        stock: 1,
        classify: 'exchange',
        type: '30',
      },
      {
        id: 42,
        title: '限量周边置换活动',
        image: guihuaCompound,
        start_time: 1795838400000,
        end_time: 1795842000000,
        activity_id: 1,
        description: '限量周边置换活动',
        is_auto: 0, is_delay: 0, is_advance: 0, advance_date: 0, delay_date: 0,
        real_start_time: 1795838400000,
        real_end_time: 1795842000000,
        stock: 1,
        classify: 'exchange',
        type: '30',
      },
    ],
  }),

  /** 商品详情（原站实测 /api/box/collection/ProductDetail/ids/54?batch_id=4） */
  'POST /api/box/collection/ProductDetail': (body) => {
    return ok('商品详情', {
      id: 54,
      issuer_id: 0,
      flux: 0,
      face_status: 0,
      series_id: 2,
      name: '辰龙',
      introduce_image: `<img src="${goodsQbanlong}" alt="" />`,
      main_image: goodsQbanlong,
      total_num: 50000,
      total_num_show: 0,
      price: '19.90',
      sale_total_num: '',
      release_time: 1795782060,
      ant_chain: null,
      purchasing_num: 100,
      buyneed: null,
      listimg: goodsQbanlong,
      soldout: 0,
      '3d_url_type': 'img',
      '3d_url': goodsQbanlong,
      purchase_information: '                            ',
      creator_id: 0,
      hasStock: 1,
      sale_status_text: 0,
      release_time_text: 0,
      release_time_date_text: '2026-11-27 22:00:00',
      imageinfo: { imagewidth: '200', imageheight: '200' },
      is_like: 0,
      is_sub: false,
      buy_num: 0,
      publisher: {
        name: '彪子文创',
        company_logo: publisherAvatar,
        user: [],
      },
      issuer: null,
      series: {
        id: 2,
        name: '古典神话',
        pattern: 1,
        resale_put_start_time: '23:57:38',
        resale_put_end_time: '23:57:38',
        resale_buy_start_time: '23:57:38',
        resale_buy_end_time: '23:57:38',
      },
      batch: {
        id: 4,
        collection_id: 54,
        start_time: 1795788000,
        end_time: 1795845600,
        num_list: '',
        purchase_quantity: 1,
        total_num: 50000,
        zuzao_id: 0,
        sale_total_num: 0,
        front_display: 1,
        fictitious_stock: 0,
        open_draw: 0,
        sign_up_start_time: null,
        sign_up_end_time: null,
        draw_virtual_num: 0,
        draw_time: 0,
        draw_user_num: 0,
        sign_up_user_num: 0,
        riorty_status: 0,
        riorty_time: 1795785720,
        weigh: 4,
        title: '',
        has_num: 1,
      },
    })
  },

  /** 创建订单（原站实测 /api/order/pay/CreateOrder，返回 300 秒支付倒计时） */
  'POST /api/order/pay/CreateOrder': (body, headers) => {
    const token = (headers.token || '').trim()
    const uid = mockDB.tokens[token]
    if (!uid) return fail('请先登录')
    const orderSn = fmtOrderSn() + String(mockDB.orderSeq).padStart(6, '0')
    const orderId = mockDB.orderSeq++
    const order = {
      id: orderId,
      order_sn: orderSn,
      user_id: uid,
      order_status: 1,
      pay_type: 4,
      series_name: '古典神话',
      goods_name: '辰龙',
      goods_cover_image: goodsQbanlong,
      series_id: 2,
      goods_id: 54,
      goods_type: 2,
      price: '19.90',
      num: Number(body?.num) || 1,
      total_price: '19.90',
      pay_time: null,
      transaction_id: orderSn,
      createtime: Math.floor(Date.now() / 1000),
      updatetime: Math.floor(Date.now() / 1000),
      deleted: 0,
      batch_id: 4,
      pay_scene: 'H5',
      pay_way: 'huifu',
      order_from: 1,
      order_type: 1,
      pay_expire: 300,
    }
    mockDB.orders.unshift(order)
    return ok('创建成功', { order_sn: orderSn, order_id: String(orderId), time: '300' })
  },

  /** 订单列表（原站实测 /api/order/order/orderList） */
  'POST /api/order/order/orderList': (body, headers) => {
    const token = (headers.token || '').trim()
    const uid = mockDB.tokens[token] || mockDB.users[0].id
    const list = mockDB.orders.filter((o) => o.user_id === uid && !o.deleted)
    return ok('订单列表', { data: list, total: list.length })
  },

  /** 订单详情（原站实测 /api/order/order/orderDetail/ids/{id}） */
  'POST /api/order/order/orderDetail': (body, headers) => {
    const token = (headers.token || '').trim()
    const uid = mockDB.tokens[token] || mockDB.users[0].id
    const id = Number(body?.ids)
    const order = mockDB.orders.find((o) => o.id === id && o.user_id === uid)
    if (!order) return fail('订单不存在')
    return ok('订单详情', {
      ...order,
      collection_code: [],
      product: {
        id: 54,
        name: '辰龙',
        main_image: goodsQbanlong,
        total_num: 50000,
        price: '19.90',
        selling_state: 1,
      },
    })
  },

  /** 取消订单（原站为 orderCancel，Mock 直接置为已取消） */
  'POST /api/order/order/cancel': (body, headers) => {
    const token = (headers.token || '').trim()
    const uid = mockDB.tokens[token] || mockDB.users[0].id
    const id = Number(body?.ids)
    const order = mockDB.orders.find((o) => o.id === id && o.user_id === uid)
    if (!order) return fail('订单不存在')
    order.order_status = 4
    return ok('取消成功', true)
  },

  /** 市场列表（原站实测 /api/market/market/getMarketList，6 条） */
  'POST /api/market/market/getMarketList': (body) => ok('操作成功', [
    { name: '酉鸡', series_id: 11, id: 51, listimg: mktFenghuang, total_num: 6666, reprice_limit: '350.00', deal_num: 5, flux: '6666', is_like: 0, market_value: 2333100, market_fluctuate: 16.67, min_price: '350.00', is_out: 1, goods_type: '2' },
    { name: '亥猪', series_id: 11, id: 50, listimg: mktXiaoxiaoshenlong, total_num: 50000, reprice_limit: '100.00', deal_num: 195, flux: '44568', is_like: 0, market_value: 4456800, market_fluctuate: 13.64, min_price: '100.00', is_out: 1, goods_type: '2' },
    { name: '辰龙', series_id: 11, id: 49, listimg: mktJinlong, total_num: 2132, reprice_limit: '2000.00', deal_num: 3, flux: '1800', is_like: 0, market_value: 3600000, market_fluctuate: 66.67, min_price: '2000.00', is_out: 1, goods_type: '2' },
    { name: '午马', series_id: 11, id: 48, listimg: mktFeilong, total_num: 500, reprice_limit: '6000.00', deal_num: 1, flux: '500', is_like: 0, market_value: 3000000, market_fluctuate: 217.8, min_price: '6000.00', is_out: 1, goods_type: '2' },
    { name: '午马', series_id: 11, id: 47, listimg: mktYifeichongtian, total_num: 4000, reprice_limit: '600.00', deal_num: 0, flux: '200', is_like: 0, market_value: 1200000, market_fluctuate: 0, min_price: '600.00', is_out: 1, goods_type: '2' },
    { name: '巳蛇', series_id: 11, id: 46, listimg: mktLongzhilei, total_num: 200000, reprice_limit: '6.00', deal_num: 2298, flux: '182452', is_like: 0, market_value: 1094712, market_fluctuate: -5.2, min_price: '6', is_out: 0, goods_type: '2' },
  ]),

  /** 市场系列 Tab（原站实测 /api/index/getSeries?type=10） */
  'POST /api/index/getSeries': (body) =>
    ok('系列', [
      { series_name: '我的关注', series_id: -2, is_def: 0, flag: 0, pattern: 1 },
      { series_name: '推荐', series_id: -1, is_def: 1, flag: 0, pattern: 1 },
      { series_name: '全部', series_id: 0, is_def: 1, flag: 0, pattern: 1 },
      { series_name: '龙腾马跃', series_id: 11, is_def: 0, flag: 0, pattern: 1 },
      { series_name: '古典神话', series_id: 2, is_def: 0, flag: 0, pattern: 1 },
    ]),

  /** 我的藏品（资产页，原站实测 /api/user_collection/user_collection/antMycollection，3 条）
   *  注：悟空/瑞雪的 main_image 在原站 CDN 已不存在（NoSuchKey），原站显示空白缩略图；
   *  复刻同样仅在图片可用时显示（onerror 置空），行为与原站一致 */
  'POST /api/user_collection/user_collection/antMycollection': (body) =>
    ok('获取成功', {
      total: 3,
      per_page: 15,
      current_page: 1,
      last_page: 1,
      data: [
        {
          collection_id: 33, num: 2, sell_num: '0', utime: 1795449921, lock_num: 0, is_collection: 0, can_compound: 0,
          collection: { id: 33, name: '寅虎', main_image: colKungfu, listimg: colKungfu, collection_level: '', total_num_show: 0, total_num: 50000, is_img_diff: 0, unfreeze_collection_id: 0, freeze_time: 0 },
        },
        {
          collection_id: 20, num: 2, sell_num: '0', utime: 1794838660, lock_num: 0, is_collection: 0, can_compound: 0,
          collection: { id: 20, name: '申猴', main_image: colWukong, listimg: colWukong, collection_level: '', total_num_show: 0, total_num: 30000, is_img_diff: 0, unfreeze_collection_id: 0, freeze_time: 0 },
        },
        {
          collection_id: 19, num: 1, sell_num: '0', utime: 1794838170, lock_num: 0, is_collection: 0, can_compound: 0,
          collection: { id: 19, name: '卯兔', main_image: colRuixue, listimg: colRuixue, collection_level: '', total_num_show: 0, total_num: 25000, is_img_diff: 0, unfreeze_collection_id: 0, freeze_time: 0 },
        },
      ],
      current_count: 5,
      current_consignment: 0,
    }),

  /** 藏品实例列表（资产页点藏品弹出的底部浮层，原站 getDetail） */
  'POST /api/user_collection/user_collection/getDetail': (body) => {
    const cid = Number(body.collection_id)
    const meta = COLLECTION_META[cid] || { name: '', image: '', total_num: 0, hash: '--' }
    const list = COLLECTION_INSTANCES[cid] || []
    return ok('获取成功', {
      list: {
        total: list.length, per_page: 1000, current_page: 1, last_page: 1,
        data: list.map((it) => ({
          collection_id: cid, collection_code: it.code, id: it.id, day: it.day,
          status: 1, is_link: 1, can_compose: 0,
        })),
        current_count: list.length, current_consignment: 0,
      },
      collection: { id: cid, name: meta.name, main_image: meta.image, total_num: meta.total_num },
    })
  },

  /** 市场藏品详情（原站实测 /api/market/market/marketGoodsDetail）
   *  龙之泪 id=46 原站返回 data:[]，页面显示「该藏品不存在」toast + 已退市空态 */
  'POST /api/market/market/marketGoodsDetail': (body) => {
    const id = Number(body.id)
    const d = GOODS_DETAIL[id]
    if (!d) return ok('操作成功', [])
    return ok('操作成功', d)
  },

  /** 寄售挂单列表（原站实测 /api/market/market/getMarketGoodsListByGoodsId）
   *  实测仅小小神龙 id=50 有 24 条挂单（¥128），其余藏品寄售为空（已退市章空态） */
  'POST /api/market/market/getMarketGoodsListByGoodsId': (body) => {
    const id = Number(body.id)
    const list = SELL_LISTS[id] || []
    return ok('操作成功', { list, count: 0, ltnum: 0 })
  },

  /** 成交记录 + 今日成交汇总（原站实测 /api/market/trade/tradingInformation）
   *  status=4 为「赠送记录」（原站实测返回 collection_code/total_num/time 列表） */
  'POST /api/market/trade/tradingInformation': (body) => {
    if (Number(body.status) === 4) {
      return ok('交易信息', {
        list: GIFT_RECORDS.map((r) => ({
          collection_code: r.code,
          total_num: r.total,
          user_collection_id: 900000 + r.code,
          price: null,
          time: r.time,
        })),
      })
    }
    const id = Number(body.goods_id)
    const d = DEAL_DATA[id]
    if (!d) {
      return ok('交易信息', {
        list: [],
        transaction_record_number: 0, current_buying: 0, current_consignment: 0,
        floor_price: 0, today_amount: 0, today_volume: 0,
        today_highest_price: '0.00', today_lowest_price: '0.00',
      })
    }
    return ok('交易信息', d)
  },

  /** 求购列表（原站实测 /api/market/trade/begBuyList，当前全部为空） */
  'POST /api/market/trade/begBuyList': () =>
    ok('操作成功', { current_page: 1, data: [], last_page: 0, per_page: 0, total: 0 }),

  /** 委托列表（原站实测 /api/market/trade/PrepaymentListMain，当前全部为空） */
  'POST /api/market/trade/PrepaymentListMain': () =>
    ok('操作成功', { total: 0, per_page: 15, current_page: 1, last_page: 0, data: [] }),

  /** 第4批：我的求购列表（原站 /api/market/trade/begBuyOrderList，实测空） */
  'POST /api/market/trade/begBuyOrderList': () =>
    ok('订单信息', { total: 0, per_page: 15, current_page: 1, last_page: 0, data: [] }),

  /** 第4批：我的委托列表（原站 /api/market/Prepayment/myOrderlist，实测空） */
  'POST /api/market/Prepayment/myOrderlist': () =>
    ok('订单信息', { total: 0, per_page: 15, current_page: 1, last_page: 0, data: [] }),

  /** 第4批：求购订单详情（原站 /api/market/trade/begBuyOrderInfo，无id返回 code:0） */
  'POST /api/market/trade/begBuyOrderInfo': () => fail('订单ID不能为空'),

  /** 第4批：委托订单详情（原站 /api/market/Prepayment/myOrderInfo，无id返回 code:0） */
  'POST /api/market/Prepayment/myOrderInfo': () => fail('订单ID不能为空'),

  /** 第4批：市场订单详情（原站 /api/order/order/saleMarketOrderDetail，实测"订单不存在"） */
  'POST /api/order/order/saleMarketOrderDetail': () => fail('订单不存在'),

  /** 第4批：转赠订单详情（原站 /api/order/order/giveOrderDetail/ids/:id） */
  'POST /api/order/order/giveOrderDetail/ids': () => fail('找不到该订单或已被删除'),


  /** 确认出售信息（原站 /api/market/trade/getSellCollectionInfo）
   *  原站实测无有效求购单时返回 {code:0, msg:"藏品不存在"}；页面 toast 后返回。
   *  数据结构取自编译产物（selected / total_price / platform_service_rate 等），见文档。 */
  'POST /api/market/trade/getSellCollectionInfo': () =>
    fail('藏品不存在'),

  /** 快捷下单（原站 /api/order/pay/fastOrderNew，未在原站触发实测——会真实下单）
   *  按原站响应结构 Mock 成功结果，仅用于演示下单流程 */
  'POST /api/order/pay/fastOrderNew': () => ok('下单成功', true),

  /** 寄售单详情（原站 POST /api/market/market/MarketDetail/ids/{挂单行id}，路径参数）
   *  实测「已售出」态返回 {code:0, msg:"已售出", data:null}（页面 toast 后返回上一页）；
   *  正常态数据结构取自编译产物，见 marketDetailData.js MARKET_DETAIL 注释 */
  'POST /api/market/market/MarketDetail/ids/': (body, headers, pathId) => {
    const id = Number(pathId)
    if (MARKET_DETAIL.id !== id) return fail('已售出')
    return ok('successfully !!!', MARKET_DETAIL)
  },

  /** 寄售下单（原站 /api/order/pay/CreateMarketOrder 与抢购 CreateMarketOrderRush，
   *  未在原站触发实测——会真实下单付款；按 CreateOrder 响应结构 Mock */
  'POST /api/order/pay/CreateMarketOrder': (body, headers) => {
    const token = (headers.token || '').trim()
    const uid = mockDB.tokens[token]
    if (!uid) return fail('请先登录')
    const orderSn = fmtOrderSn() + String(mockDB.orderSeq).padStart(6, '0')
    const orderId = mockDB.orderSeq++
    const d = MARKET_DETAIL
    mockDB.orders.unshift({
      id: orderId,
      order_sn: orderSn,
      user_id: uid,
      order_status: 1,
      pay_type: Number(body?.pay_type) || 4,
      series_name: d.series_name,
      goods_name: d.name,
      goods_cover_image: d.product.main_image,
      series_id: d.product.series_id || 11,
      goods_id: d.product.id,
      goods_type: 2,
      price: d.price,
      num: 1,
      total_price: d.price,
      pay_time: null,
      transaction_id: orderSn,
      createtime: Math.floor(Date.now() / 1000),
      updatetime: Math.floor(Date.now() / 1000),
      deleted: 0,
      pay_scene: 'H5',
      pay_way: body?.pay_way || 'huifu',
      order_from: 1,
      order_type: 2,
      market_goods_id: d.id,
      collection_code: d.user_collection.collection_code,
      pay_expire: 300,
    })
    return ok('创建成功', { order_sn: orderSn, order_id: String(orderId), time: '300' })
  },

  'POST /api/order/pay/CreateMarketOrderRush': (body, headers) =>
    mockRoutes['POST /api/order/pay/CreateMarketOrder'](body, headers),

  /** 第5批：藏品详情（原站 /api/user_collection/user_collection/detail/ids/:id，无有效id返回 code:0） */
  'POST /api/user_collection/user_collection/detail/ids': () => fail('收藏不存在或者已经被删除了'),

  /** 第5批：签到首页（原站 /addons/signin/api.index/index） */
  'POST /addons/signin/api.index/index': () =>
    ok('', {
      signinscore: { s1: '1', s2: '2', s3: '3', s4: '4', s5: '5', s6: '6', s7: '7', sn: '7' },
      isfillup: '1', fillupscore: '100', fillupdays: '3', ranklist: [],
    }),
  'POST /addons/signin/api.index/monthSign': () => ok('', []),

  /** 第5批：排行榜（原站 /api/market/market/marketrebang，12 条） */
  'POST /api/market/market/marketrebang': () => ok('ok', [
    { id:44, name:'巳蛇', total_num:300000, flux:178456, min_price:5, hotnum:44665 },
    { id:60, name:'子鼠', total_num:100000, flux:53018, min_price:25, hotnum:3862 },
    { id:61, name:'戌狗', total_num:50000, flux:50000, min_price:10, hotnum:1899 },
    { id:62, name:'亥猪', total_num:50000, flux:20569, min_price:'128.00', hotnum:1303 },
    { id:63, name:'午马', total_num:4000, flux:200, min_price:'600.00', hotnum:220 },
    { id:64, name:'酉鸡', total_num:6666, flux:6666, min_price:'350.00', hotnum:206 },
    { id:65, name:'游龙', total_num:6000, flux:4224, min_price:'258.00', hotnum:146 },
    { id:66, name:'酉鸡', total_num:11000, flux:250, min_price:'1200.00', hotnum:92 },
    { id:67, name:'辰龙', total_num:2132, flux:1800, min_price:'2000.00', hotnum:64 },
    { id:68, name:'戌狗', total_num:600, flux:600, min_price:1000, hotnum:48 },
    { id:69, name:'丑牛', total_num:1146, flux:799, min_price:'1000.00', hotnum:14 },
    { id:70, name:'午马', total_num:500, flux:500, min_price:'6000.00', hotnum:8 },
  ]),

  /** 第5批：返佣排行榜（原站 /api/user/commison_rank 实测 404，页面显示空态） */
  'POST /api/user/commison_rank': () => fail('An error occurred'),

  /** 第6批：开盒记录（原站实测当前为空） */
  'POST /api/box/blind_box/openlog': () =>
    ok('开盲盒记录', { total: 0, per_page: '20', current_page: 1, last_page: 0, data: [] }),

  /** 第6批：合成活动记录（原站实测当前为空） */
  'POST /api/synthesis/recordList': () =>
    ok('successfully !!!', { total: 0, per_page: 15, current_page: 1, last_page: 0, data: [] }),

  /** 第6批：合成记录详情（本地落库的合成结果） */
  'POST /api/synthesis/recordInfo': (body) => {
    const id = String(body.id || body.recordId || '')
    const rec = getSynthRecords().find((r) => String(r.id) === id)
    return rec ? ok('successfully !!!', rec) : fail('记录不存在')
  },

  /** ===== 卯兔合成流程（原站 /synthesis/* 实测）===== */
  /** 点活动卡片弹「请选择合成材料」：卯兔需辰龙*12 */
  'POST /api/synthesis/material': (body) => {
    const playId = String(body.play_id || '')
    if (playId === '23') return ok('successfully !!!', [{ play_id: '23', grp: 'A', title: '辰龙*12' }])
    // 辰龙等活动：给一组通用材料，保证流程可走
    return ok('successfully !!!', [{ play_id: playId || '6', grp: 'A', title: '辰龙*12' }])
  },
  /** 合成详情页规则：材料藏品78(辰龙)×12，每人限合3次 */
  'POST /api/synthesis/playInfo': (body) => {
    const playId = String(body.play_id || body.id || '')
    const play = [
      { id: 6, title: '《辰龙》合成活动！（一）', image: youlongCompound },
      { id: 7, title: '《辰龙》合成活动！（二）', image: youlongCompound },
      { id: 23, title: '《卯兔》合成活动！', image: guihuaCompound },
    ].find((p) => String(p.id) === playId)
    if (!play) return fail('玩法不存在')
    return ok('successfully !!!', {
      id: play.id,
      activity_id: 1,
      image: play.image,
      title: play.title,
      description: play.title,
      start_time: '2026-11-30 12:00:00',
      end_time: '2026-11-30 13:00:00',
      status: '10',
      synthetic_collection_json: null,
      switch: 1,
      snapshot_ids: null,
      synthetic_rule: '20',
      result_rule: '20',
      rule_id: play.id,
      advanced_ids: null,
      advanced_time: 0,
      user_max: 3,
      is_auto: 0, is_delay: 0, is_advance: 0,
      delay_date: 0, advance_date: 0,
      type: '10',
      rule_text: [
        { name: '材料一', rule_id: 48, collection_ids: '78', number: 12, collectionList: [] },
      ],
    })
  },
  /** 一键放入材料：选藏品弹窗数据（辰龙 id=78） */
  'POST /api/synthesis/selectCollection': (body) => {
    const ids = String(body.collection_ids || '')
    if (ids.includes('78')) {
      // 原站当前账号 userHaveCollectionList 为空（只能去购买）；本地演示模拟已拥有 12 个辰龙，
      // 保留 needBuyCollectionList 的「去购买」入口以对齐原站 UI，让合成流程可完整走通。
      const have = Array.from({ length: 12 }, (_, i) => ({
        id: 90000 + i,
        name: '辰龙',
        main_image: longdanImg,
        collection_code: `#7800${i + 1}`,
        collection_id: '78',
      }))
      return ok('successfully !!!', {
        needBuyCollectionList: [
          { id: 78, name: '辰龙', total_num: 180000, main_image: longdanImg, collection_code: '', collection_id: '' },
        ],
        userHaveCollectionList: have,
      })
    }
    return ok('successfully !!!', { needBuyCollectionList: [], userHaveCollectionList: [] })
  },
  /** 立即合成：记录结果并返回 recordId */
  'POST /api/synthesis/synthesizeNow': (body) => {
    const recordId = Date.now()
    const rec = saveSynthRecord({
      id: recordId,
      play_id: body.play_id || '23',
      title: '《卯兔》',
      image: guihuaCompound,
      result_name: '卯兔',
      createtime: now(),
    })
    return ok('successfully !!!', { recordId })
  },

  /** 第6批：藏品详情（盲盒详情页复用，无有效id） */
  'POST /api/user_collection/user_collection/detail/ids/undefined': () => fail('收藏不存在或者已经被删除了'),

  /** 第7批：公告分类（原站实测 5 类） */
  'POST /api/index/affichetypelist': () => ok('查询成功', [
    { id: 1, name: '活动公告' }, { id: 2, name: '上新公告' }, { id: 5, name: '寄售公告' },
    { id: 6, name: '运营公告' }, { id: 13, name: '限价公告' },
  ]),

  /** 第8批：转赠记录（原站实测当前为空） */
  'POST /api/user/aboutGift': () =>
    ok('转赠记录', { total: 0, per_page: 15, current_page: 1, last_page: 0, data: [] }),

  /** 第8批：寄售列表（原站实测当前为空） */
  'POST /api/order/order/myConsignment': () =>
    ok('寄售列表', { total: 0, per_page: 10, current_page: 1, last_page: 0, data: [] }),

  /** 第8批：邀请排行（原站实测 total_num=0） */
  'POST /api/user/ranking': () =>
    ok('查询成功', { data: { my_list: [], vip_time_num: 0, real_name_num: 0, yx_num: 0, total_num: 0, buy_num: 0 }, my: '', activityRule: '' }),

  /** 第8批：被邀请人清单（原站实测 404） */
  'POST /api/user/bei_yao_list': () => fail('An error occurred'),

  /** 藏品详情（原站 detail/ids/:id，id 为实例 id；前缀路由，剩余路径 = 实例id） */
  'POST /api/user_collection/user_collection/detail/ids/': (body, headers, rest) => {
    const instId = Number(rest)
    let found = null
    let cid = 0
    for (const key of Object.keys(COLLECTION_INSTANCES)) {
      const hit = COLLECTION_INSTANCES[key].find((it) => it.id === instId)
      if (hit) { found = hit; cid = Number(key); break }
    }
    if (!found) return fail('收藏不存在或者已经被删除了')
    const meta = COLLECTION_META[cid]
    return ok('详情', {
      id: found.id, collection_id: cid, collection_code: found.code, rz_code: found.rz,
      user_hash_text: meta.hash,
      product: { id: cid, name: meta.name, main_image: meta.image, total_num: meta.total_num },
      resale_button_msg: '',
    })
  },

  /** 第9批：抽奖活动统计（原站实测 data:[]） */
  'POST /api/lottery/statistics': () => ok('successfully !!!', []),

  /** 第9批：抽奖活动信息（原站实测暂无抽奖活动 code:0） */
  'POST /api/lottery/info': () => fail('暂无抽奖活动'),

  /** 第9批：中签记录（原站实测 data:[]） */
  'POST /api/draw/drawLog': () => ok('获取成功', []),

  /** 全民抽签发售（h5.kezhi.xyz 实测，见 docs/08）——本地 mock 状态持久化 */
  'POST /api/draw/drawRecord': () => {
    const st = readDrawState()
    return ok('获取成功', st.codes.map((c) => ({ nickname: '藏友***' + c.slice(-3) })))
  },
  'POST /api/draw/get': (body) => {
    const id = Number(body && body.id) || 7
    const st = readDrawState()
    // 原站实测活动期：2026-12-01 00:00 ~ 12-02 23:59:59，开奖 12-03 12:00，购买 12-03 14:00
    // 若当前已过活动期，整体平移到今天起，保证演示站始终处于"抽签进行中"
    const REAL = { s: 1796054400, e: 1796227199, w: 1796270400, p: 1796277600 }
    const now = Math.floor(Date.now() / 1000)
    const shift = now > REAL.e ? (now - 3600) - REAL.s : 0
    const detail = {
      id,
      title: '全民抽签发售重磅来袭！',
      reg_start_time: REAL.s + shift,
      reg_end_time: REAL.e + shift,
      winning_time: REAL.w + shift,
      purchase_time: REAL.p + shift,
      content: DRAW_RULE_HTML,
      switch: 1,
      initial_draw_count: 23000,
      is_run: 0,
      run_time: null,
      push_queue: 0,
      get_draw_max: 99999,
      how_people_get_draw: 1,
      draw_video: null,
      materials: null,
      fm_image: '/uploads/20261128/8980280db08456f9fae5c4cdbd2fde11.jpg',
      codeList: st.codes.map((c) => ({ code: c, status: 0 })),
      remaining: st.remaining,
      draw_number: 0,
      all_count: st.allCount,
      else_draw_number: '99999',
      remaining_invited: st.remainingInvited,
    }
    return ok('获取成功', detail)
  },
  'POST /api/draw/draw': (body) => {
    const st = readDrawState()
    if (st.remaining <= 0) return fail('次数不足')
    const code = String(Math.floor(100000 + Math.random() * 900000))
    st.codes.push(code)
    st.remaining = Math.max(0, st.remaining - 1)
    st.allCount += 1
    st.remainingInvited = 1
    writeDrawState(st)
    return ok('报名成功', code)
  },

  /** 第10批：公告详情（原站实测 afficheDetail/ids/{id}，页面正文已内联静态化） */
  'POST /api/index/afficheDetail/ids/': () => ok('详情', {
    id: 54, collection_ids: '', title: '【彪子文创活动公告】趣味签到合成活动来袭！', describe: '', content: '',
  }),

  /** 第10批：谣言墙详情（原站实测 data:null） */
  'POST /api/discover/rumor_wall/info': () => ok('successfully !!!', null),

  /** 第10批：新闻详情（原站实测 data:null） */
  'POST /api/discover/ant_news/info': () => ok('successfully !!!', null),

  /** 第11批：积分商城商品列表（原站实测 total=0） */
  'POST /api/crystal_goods/list': () => ok('successfully !!!', { total: 0, per_page: 15, current_page: 1, last_page: 0, data: [] }),

  /** 第11批：积分明细（原站实测 data:[]） */
  'POST /api/crystal_goods/crystalDetail': () => ok('successfully !!!', { total: 0, per_page: 15, current_page: 1, last_page: 0, data: [] }),

  /** 第11批：兑换记录（原站实测 data:[]） */
  'POST /api/crystal_goods/exchangeRecord': () => ok('successfully !!!', { total: 0, per_page: 15, current_page: 1, last_page: 0, data: [] }),

  /** 第11批：积分商品详情（原站实测商品不存在 code:0） */
  'POST /api/crystal_goods/info': () => fail('商品不存在'),

  /** 第11批：活动中心分类/列表（原站实测 data:[]） */
  'POST /api/Activity/category': () => ok('分类列表', []),
  'POST /api/activity/index': () => ok('请求成功', { total: 0, per_page: 10, current_page: 1, last_page: 0, data: [] }),

  /** 第11批：大师动态（原站实测 data:[]） */
  'POST /api/user/masterlist': () => ok('成功', []),
  'POST /api/user/masterinfo': () => ok('成功', []),
}

function fmtOrderSn() {
  const d = new Date()
  const p = (n, l = 2) => String(n).padStart(l, '0')
  return (
    `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}` +
    `${p(d.getMilliseconds(), 3)}${Math.floor(Math.random() * 900 + 100)}`
  )
}
