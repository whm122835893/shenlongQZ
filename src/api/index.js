import request from './request'

/** 登录（账号 + 密码） */
export const login = (account, password) =>
  request({ url: '/api/user/login', method: 'POST', data: { account, password } })

/** 获取用户信息 */
export const getUserInfo = () =>
  request({ url: '/api/user/getUserInfo', method: 'POST', data: {} })

/** 修改个人资料（昵称/头像，原站 POST /api/user/profile） */
export const updateProfile = (data) =>
  request({ url: '/api/user/profile', method: 'POST', data })

/** 全局配置 */
export const getConfig = (key) =>
  request({ url: '/api/index/getConfig', method: 'POST', data: { key } })

/** 首页轮播图 */
export const getBanner = (type = 1) =>
  request({ url: '/api/banner/show/getBanner', method: 'POST', data: { type } })

/** 公告列表 */
export const getAfficheList = () =>
  request({ url: '/api/index/afficheList', method: 'POST', data: {} })

/** DIY 装修配置（金刚区菜单） */
export const getDiypage = () =>
  request({ url: '/addons/diypage/index', method: 'POST', data: {} })

/** 发售日历（首页商品列表） */
export const getSaleCalendar = (page = 1) =>
  request({ url: '/api/box/blind_box/list', method: 'POST', data: { page } })

/** 合成主题（首页「精彩活动」） */
export const getThemeInfo = (thm = '1') =>
  request({ url: '/api/synthesis/themeinfo', method: 'POST', data: { thm } })

/** 商品详情（购买流程：详情页） */
export const getProductDetail = (ids, batch_id) =>
  request({ url: '/api/box/collection/ProductDetail', method: 'POST', data: { ids, batch_id } })

/** 创建订单（购买流程：确认订单页） */
export const createOrder = (data) =>
  request({ url: '/api/order/pay/CreateOrder', method: 'POST', data })

/** 订单列表 */
export const getOrderList = (data = {}) =>
  request({ url: '/api/order/order/orderList', method: 'POST', data })

/** 订单详情 */
export const getOrderDetail = (ids) =>
  request({ url: '/api/order/order/orderDetail', method: 'POST', data: { ids } })

/** 取消订单 */
export const cancelOrder = (ids) =>
  request({ url: '/api/order/order/cancel', method: 'POST', data: { ids } })

/** 市场列表 */
export const getMarketList = () =>
  request({ url: '/api/market/market/getMarketList', method: 'POST', data: { page: 1 } })

/** 市场系列 Tab */
export const getSeries = (type = 10) =>
  request({ url: '/api/index/getSeries', method: 'POST', data: { type } })

/** 我的藏品（资产页列表） */
export const getMyCollection = (keywords = '', onlyCompound = 0) =>
  request({
    url: '/api/user_collection/user_collection/antMycollection',
    method: 'POST',
    data: { keywords, can_compound: onlyCompound, page: 1 },
  })

/** 藏品实例列表（资产页点藏品弹出的底部浮层，原站 getDetail） */
export const getCollectionInstances = (collectionId) =>
  request({
    url: '/api/user_collection/user_collection/getDetail',
    method: 'POST',
    data: { collection_id: collectionId, types: 2, page: 1 },
  })

/** 藏品详情（浮层点"去寄售"进入，原站 detail/ids/:id，id 为实例 id） */
export const getCollectionDetail = (id) =>
  request({ url: `/api/user_collection/user_collection/detail/ids/${id}`, method: 'POST', data: {} })

/** 市场藏品详情（市场列表行点击进入） */
export const getMarketGoodsDetail = (id, type = 2) =>
  request({ url: '/api/market/market/marketGoodsDetail', method: 'POST', data: { id, type } })

/** 寄售挂单列表（市场详情页） */
export const getMarketGoodsListByGoodsId = (id, type = 2) =>
  request({
    url: '/api/market/market/getMarketGoodsListByGoodsId',
    method: 'POST',
    data: { page: 1, sort: 'price', type, id, order: 'asc' },
  })

/** 成交记录 + 今日成交汇总（市场详情页「成交」Tab） */
export const getTradingInformation = (goodsId, status = 1) =>
  request({
    url: '/api/market/trade/tradingInformation',
    method: 'POST',
    data: { goods_id: goodsId, status, page: 1 },
  })

/** 求购列表（市场详情页「求购」Tab） */
export const getBegBuyList = (id, type = 2) =>
  request({
    url: '/api/market/trade/begBuyList',
    method: 'POST',
    data: { page: 1, sort: 'desc', type, id, order: 'asc' },
  })

/** 委托列表（市场详情页「委托」Tab） */
export const getPrepaymentListMain = (id, type = 2) =>
  request({
    url: '/api/market/trade/PrepaymentListMain',
    method: 'POST',
    data: { page: 1, sort: 'desc', type, id, order: 'asc' },
  })

/** 相关公告（市场详情页「相关公告」Tab，search=藏品名） */
export const getAfficheListBySearch = (search) =>
  request({ url: '/api/index/afficheList', method: 'POST', data: { page: 1, search } })

/** 快捷下单（市场详情页底部按钮 → 快捷下单页确认） */
export const fastOrderNew = (data) =>
  request({ url: '/api/order/pay/fastOrderNew', method: 'POST', data })

/** 寄售单详情（寄售列表行点击 → /pages/market/detail，原站路径参数 RESTful） */
export const getMarketDetail = (id) =>
  request({ url: `/api/market/market/MarketDetail/ids/${id}`, method: 'POST' })

/** 寄售下单（寄售单详情弹窗确认；抢购单走 CreateMarketOrderRush） */
export const createMarketOrder = (data, rush = false) =>
  request({
    url: rush ? '/api/order/pay/CreateMarketOrderRush' : '/api/order/pay/CreateMarketOrder',
    method: 'POST',
    data,
  })

/** 赠送记录（原站 /api/market/trade/tradingInformation status=4） */
export const getGiftRecords = (page = 1) =>
  request({ url: '/api/market/trade/tradingInformation', method: 'POST', data: { status: 4, page } })

/** 确认出售信息（原站 /api/market/trade/getSellCollectionInfo） */
export const getSellBegInfo = (data = {}) =>
  request({ url: '/api/market/trade/getSellCollectionInfo', method: 'POST', data })

/** 第4批：我的求购列表 / 详情 */
export const getBegBuyOrderList = (data = {}) =>
  request({ url: '/api/market/trade/begBuyOrderList', method: 'POST', data })
export const getBegBuyOrderInfo = (id) =>
  request({ url: '/api/market/trade/begBuyOrderInfo', method: 'POST', data: { id } })

/** 第4批：我的委托列表 / 详情 */
export const getMyOrderList = (data = {}) =>
  request({ url: '/api/market/Prepayment/myOrderlist', method: 'POST', data })
export const getMyOrderInfo = (id) =>
  request({ url: '/api/market/Prepayment/myOrderInfo', method: 'POST', data: { id } })

/** 第4批：市场订单详情 / 转赠订单详情 */
export const getSaleMarketOrderDetail = (id) =>
  request({ url: '/api/order/order/saleMarketOrderDetail', method: 'POST', data: { id } })
export const getGiveOrderDetail = (id) =>
  request({ url: `/api/order/order/giveOrderDetail/ids/${id}`, method: 'POST', data: {} })

/** 第6批：开盒记录 / 合成记录 / 合成详情 / 玩法详情 */
export const getBlindBoxOpenLog = (data = {}) =>
  request({ url: '/api/box/blind_box/openlog', method: 'POST', data })
export const getSynthesisRecordList = (data = {}) =>
  request({ url: '/api/synthesis/recordList', method: 'POST', data })
export const getSynthesisRecordInfo = (id) =>
  request({ url: '/api/synthesis/recordInfo', method: 'POST', data: { id } })
export const getSynthesisPlayInfo = (data = {}) =>
  request({ url: '/api/synthesis/playInfo', method: 'POST', data: typeof data === 'object' ? data : { id: data } })
/** 合成材料组（点活动卡片弹"请选择合成材料"） */
export const getSynthesisMaterial = (data = {}) =>
  request({ url: '/api/synthesis/material', method: 'POST', data })
/** 选藏品弹窗（一键放入材料时调，返回需要购买/已拥有的藏品） */
export const getSynthesisSelectCollection = (data = {}) =>
  request({ url: '/api/synthesis/selectCollection', method: 'POST', data })
/** 立即合成提交 */
export const synthesizeNow = (data = {}) =>
  request({ url: '/api/synthesis/synthesizeNow', method: 'POST', data })

/** 全民抽签活动（h5.kezhi.xyz 实测，见 docs/08） */
export const getDrawInfo = (id) =>
  request({ url: '/api/draw/get', method: 'POST', data: { id } })
export const getDrawRecord = (id) =>
  request({ url: '/api/draw/drawRecord', method: 'POST', data: { id } })
export const submitDraw = (id) =>
  request({ url: '/api/draw/draw', method: 'POST', data: { id } })
