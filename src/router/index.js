import { createRouter, createWebHashHistory } from 'vue-router'

// 路由按原站 hash 模式组织：#/pages/xxx/xxx
const routes = [
  {
    path: '/',
    redirect: '/pages/login/login',
  },
  {
    path: '/pages/login/login',
    name: 'Login',
    component: () => import('@/views/login/Login.vue'),
    meta: { title: '登录' },
  },
  {
    path: '/pages/index/index',
    name: 'Home',
    component: () => import('@/views/index/Home.vue'),
    meta: { title: '彪子文创' },
  },
  {
    // 合成中心（金刚区「活动入口」/ 合成列表卡片统一入口，两处已合并为这一页）
    path: '/pages/compound/compound',
    name: 'CompoundCenter',
    component: () => import('@/views/compound/CompoundCenter.vue'),
    meta: { title: '合成中心' },
  },
  {
    // 旧合成列表路由 → 统一重定向到合成中心（合并遗留兼容）
    path: '/pages/compound/index',
    redirect: '/pages/compound/compound',
  },
  {
    // 市场 Tab 主页（底部导航「市场」，流动市场列表）
    path: '/pages/market/market',
    name: 'Market',
    component: () => import('@/views/market/Market.vue'),
    meta: { title: '市场' },
  },
  {
    // 藏品市场详情页（市场列表行点击进入：挂单列表/成交/相关公告）
    path: '/pages/market/marketGoodsList',
    name: 'MarketGoodsList',
    component: () => import('@/views/market/MarketGoodsList.vue'),
    meta: { title: '藏品市场详情' },
  },
  {
    // 确认订单页（寄售详情「立即购买/立即抢购」进入，对齐 iBox 确认订单页）
    path: '/pages/order/confirmOrder',
    name: 'ConfirmOrder',
    component: () => import('@/views/order/ConfirmOrder.vue'),
    meta: { title: '确认订单' },
  },
  {
    // 快捷下单页（市场详情底部「快捷下单」按钮进入）
    path: '/pages/market/fastOrder',
    name: 'FastOrder',    component: () => import('@/views/market/FastOrder.vue'),
    meta: { title: '快捷下单' },
  },
  {
    // 寄售单详情页（寄售列表行点击进入，原站标题「寄售详情」）
    path: '/pages/market/detail',
    name: 'MarketDetail',
    component: () => import('@/views/market/MarketDetail.vue'),
    meta: { title: '寄售详情' },
  },
  {
    // 批量下单页（市场详情底部「批量下单」按钮进入，原站标题「批量购买」）
    path: '/pages/market/batchPay',
    name: 'BatchPay',
    component: () => import('@/views/market/BatchPay.vue'),
    meta: { title: '批量购买' },
  },
  {
    // 资产 Tab 主页（底部导航「资产」，数字资产-藏品列表）
    path: '/pages/assets/assets',
    name: 'Assets',
    component: () => import('@/views/assets/Assets.vue'),
    meta: { title: '数字资产' },
  },
  {
    // 我的 Tab 主页（底部导航「我的」，个人信息 + 功能入口）
    path: '/pages/my/my',
    name: 'My',
    component: () => import('@/views/my/My.vue'),
    meta: { title: '我的' },
  },
  // ===== 第一批：市场链路补全（7 页）=====
  {
    // 搜索页（市场搜索框进入，数字藏品/盲盒两 Tab）
    path: '/pages/market/search',
    name: 'MarketSearch',
    component: () => import('@/views/market/Search.vue'),
    meta: { title: '搜索' },
  },
  {
    // 分类管理页（市场分类入口，我的分类/其他分类）
    path: '/pages/market/categoryManager',
    name: 'CategoryManager',
    component: () => import('@/views/market/CategoryManager.vue'),
    meta: { title: '分类' },
  },
  {
    // 赠送记录页（我的-售出记录进入）
    path: '/pages/market/giftRecord',
    name: 'GiftRecord',
    component: () => import('@/views/market/GiftRecord.vue'),
    meta: { title: '赠送记录' },
  },
  {
    // 确认出售页（求购单匹配出售，原站需有效求购单才能进入）
    path: '/pages/market/sellBegBuy',
    name: 'SellBegBuy',
    component: () => import('@/views/market/SellBegBuy.vue'),
    meta: { title: '以求购价出售' },
  },
  {
    // 发起求购页
    path: '/pages/market/submitBegBuy',
    name: 'SubmitBegBuy',
    component: () => import('@/views/market/SubmitBegBuy.vue'),
    meta: { title: '发起求购' },
  },
  {
    // 发起委托页（原站 title=委托购买）
    path: '/pages/market/submitEntrust',
    name: 'SubmitEntrust',
    component: () => import('@/views/market/SubmitEntrust.vue'),
    meta: { title: '委托购买' },
  },
  {
    // GM 工会页（市场工会入口）
    path: '/pages/market/tradeUnion',
    name: 'TradeUnion',
    component: () => import('@/views/market/TradeUnion.vue'),
    meta: { title: 'GM工会' },
  },
  {
    // 商品详情页（发售藏品）
    path: '/pages/product/collection',
    name: 'GoodsDetail',
    component: () => import('@/views/product/GoodsDetail.vue'),
    meta: { title: '藏品详情' },
  },
  {
    // 确认订单页（购买流程）
    path: '/pages/product/buy',
    name: 'OrderBuy',
    component: () => import('@/views/product/OrderBuy.vue'),
    meta: { title: '确认订单' },
  },
  {
    // 订单列表页
    path: '/pages/order/list',
    name: 'OrderList',
    component: () => import('@/views/order/OrderList.vue'),
    meta: { title: '订单列表' },
  },
  {
    // 订单详情页
    path: '/pages/order/defaultDetail',
    name: 'OrderDetail',
    component: () => import('@/views/order/OrderDetail.vue'),
    meta: { title: '订单详情' },
  },
  // ===== 第二批：我的·信息与设置 8 页 =====
  {
    path: '/pages/my/info',
    name: 'MyInfo',
    component: () => import('@/views/my/Info.vue'),
    meta: { title: '个人信息' },
  },
  {
    path: '/pages/my/safe',
    name: 'MySafe',
    component: () => import('@/views/my/Safe.vue'),
    meta: { title: '安全中心' },
  },
  {
    path: '/pages/my/setting',
    name: 'MySetting',
    component: () => import('@/views/my/Setting.vue'),
    meta: { title: '设置' },
  },
  {
    path: '/pages/my/about',
    name: 'MyAbout',
    component: () => import('@/views/my/About.vue'),
    meta: { title: '关于我们' },
  },
  {
    path: '/pages/my/service',
    name: 'MyService',
    component: () => import('@/views/my/Service.vue'),
    meta: { title: '客服' },
  },
  {
    path: '/pages/my/privacy',
    name: 'MyPrivacy',
    component: () => import('@/views/my/Privacy.vue'),
    meta: { title: '隐私设置' },
  },
  {
    path: '/pages/my/cancellation',
    name: 'MyCancellation',
    component: () => import('@/views/my/Cancellation.vue'),
    meta: { title: '注销账号申请' },
  },
  {
    path: '/pages/my/empty',
    name: 'MyEmpty',
    component: () => import('@/views/my/Empty.vue'),
    meta: { title: '' },
  },
  // 第3批：我的·地址与操作码 8 页
  {
    path: '/pages/my/address/list',
    name: 'AddressList',
    component: () => import('@/views/my/AddressList.vue'),
    meta: { title: '收货地址' },
  },
  {
    path: '/pages/my/address/edit',
    name: 'AddressEdit',
    component: () => import('@/views/my/AddressEdit.vue'),
    meta: { title: '编辑地址' },
  },
  {
    path: '/pages/my/flowDoc',
    name: 'FlowDoc',
    component: () => import('@/views/my/FlowDoc.vue'),
    meta: { title: '流转记录' },
  },
  {
    path: '/pages/my/join',
    name: 'Join',
    component: () => import('@/views/my/Join.vue'),
    meta: { title: '加入社群' },
  },
  {
    path: '/pages/my/depositinquiry',
    name: 'DepositInquiry',
    component: () => import('@/views/my/DepositInquiry.vue'),
    meta: { title: '存证查询' },
  },
  {
    path: '/pages/my/enablingcenter',
    name: 'EnablingCenter',
    component: () => import('@/views/my/EnablingCenter.vue'),
    meta: { title: '赋能中心' },
  },
  {
    path: '/pages/my/actionPwd/getCode',
    name: 'ActionPwdGetCode',
    component: () => import('@/views/my/ActionPwdGetCode.vue'),
    meta: { title: '验证手机号' },
  },
  {
    path: '/pages/my/actionPwd/setPwd',
    name: 'ActionPwdSetPwd',
    component: () => import('@/views/my/ActionPwdSetPwd.vue'),
    meta: { title: '' },
  },
  // 第4批：订单中心
  {
    path: '/pages/order/orderSubmit',
    name: 'OrderSubmit',
    component: () => import('@/views/order/OrderSubmit.vue'),
    meta: { title: '确认订单' },
  },
  {
    path: '/pages/order/compoundDetail',
    name: 'CompoundDetail',
    component: () => import('@/views/order/CompoundDetail.vue'),
    meta: { title: '' },
  },
  {
    path: '/pages/order/beg/list',
    name: 'BegList',
    component: () => import('@/views/order/BegList.vue'),
    meta: { title: '我的求购' },
  },
  {
    path: '/pages/order/entrust/list',
    name: 'EntrustList',
    component: () => import('@/views/order/EntrustList.vue'),
    meta: { title: '我的委托' },
  },
  {
    path: '/pages/order/beg/info',
    name: 'BegInfo',
    component: () => import('@/views/order/OrderInfoBlank.vue'),
    props: { title: '订单详情' },
    meta: { title: '订单详情' },
  },
  {
    path: '/pages/order/entrust/info',
    name: 'EntrustInfo',
    component: () => import('@/views/order/OrderInfoBlank.vue'),
    props: { title: '订单详情' },
    meta: { title: '订单详情' },
  },
  {
    path: '/pages/order/marketDetail',
    name: 'MarketOrderDetail',
    component: () => import('@/views/order/OrderInfoBlank.vue'),
    props: { title: '订单详情' },
    meta: { title: '订单详情' },
  },
  {
    path: '/pages/order/regiftDetail',
    name: 'RegiftDetail',
    component: () => import('@/views/order/OrderInfoBlank.vue'),
    props: { title: '订单详情', emptyMsg: '找不到该订单或已被删除' },
    meta: { title: '订单详情' },
  },
  // 第5批：资产延伸
  {
    path: '/pages/myCollection/myCollection',
    name: 'MyCollection',
    component: () => import('@/views/myCollection/MyCollection.vue'),
    meta: { title: '藏品' },
  },
  {
    path: '/pages/myCollection/collectionDetails',
    name: 'CollectionDetails',
    component: () => import('@/views/myCollection/CollectionDetails.vue'),
    meta: { title: '' },
  },
  {
    path: '/pages/myCollection/search',
    name: 'MyCollectionSearch',
    component: () => import('@/views/myCollection/Search.vue'),
    meta: { title: '' },
  },
  {
    path: '/pages/wallet/wallet',
    name: 'Wallet',
    component: () => import('@/views/wallet/Wallet.vue'),
    meta: { title: '我的钱包' },
  },
  {
    path: '/pages/sign/index',
    name: 'Sign',
    component: () => import('@/views/other/Sign.vue'),
    meta: { title: '签到中心' },
  },
  {
    path: '/pages/leaderboard/leaderboard',
    name: 'Leaderboard',
    component: () => import('@/views/other/Leaderboard.vue'),
    meta: { title: '' },
  },
  {
    path: '/pages/rebate/leaderboard',
    name: 'RebateLeaderboard',
    component: () => import('@/views/other/RebateLeaderboard.vue'),
    meta: { title: '' },
  },
  {
    path: '/pages/rules/rules',
    name: 'Rules',
    component: () => import('@/views/other/Rules.vue'),
    meta: { title: '活动规则' },
  },
  // 第6批：盲盒与合成玩法
  {
    path: '/pages/blindBox/index',
    name: 'BlindBoxIndex',
    component: () => import('@/views/blindBox/Index.vue'),
    meta: { title: '我的盲盒' },
  },
  {
    path: '/pages/blindBox/blindBoxDetails',
    name: 'BlindBoxDetails',
    component: () => import('@/views/blindBox/Details.vue'),
    meta: { title: '' },
  },
  {
    path: '/pages/blindBox/openRecord',
    name: 'BlindBoxOpenRecord',
    component: () => import('@/views/blindBox/OpenRecord.vue'),
    meta: { title: '开盒记录' },
  },
  {
    path: '/pages/blindBox/result',
    name: 'BlindBoxResult',
    component: () => import('@/views/blindBox/Result.vue'),
    meta: { title: '盲盒结果' },
  },
  {
    path: '/pages/blindBox/result2',
    name: 'BlindBoxResult2',
    component: () => import('@/views/blindBox/Result2.vue'),
    meta: { title: '盲盒结果' },
  },
  {
    path: '/pages/compound/record',
    name: 'CompoundRecord',
    component: () => import('@/views/compound/Record.vue'),
    meta: { title: '活动记录' },
  },
  {
    path: '/pages/compound/result',
    name: 'CompoundResult',
    component: () => import('@/views/compound/Result.vue'),
    meta: { title: '合成结果' },
  },
  {
    path: '/pages/compound/schemeDetails',
    name: 'CompoundSchemeDetails',
    component: () => import('@/views/compound/SchemeDetails.vue'),
    meta: { title: '' },
  },
  // 第7批：账号入口与公告
  {
    path: '/pages/index/start',
    name: 'Start',
    component: () => import('@/views/login/Start.vue'),
    meta: { title: '' },
  },
  {
    path: '/pages/index/downloadApp',
    name: 'DownloadApp',
    component: () => import('@/views/other/DownloadApp.vue'),
    meta: { title: 'App下载' },
  },
  {
    path: '/pages/login/captchaLogin',
    name: 'CaptchaLogin',
    component: () => import('@/views/login/CaptchaLogin.vue'),
    meta: { title: '' },
  },
  {
    path: '/pages/login/captchaConfirm',
    name: 'CaptchaConfirm',
    component: () => import('@/views/login/CaptchaConfirm.vue'),
    meta: { title: '' },
  },
  {
    path: '/pages/login/register',
    name: 'Register',
    component: () => import('@/views/login/Register.vue'),
    meta: { title: '' },
  },
  {
    path: '/pages/login/forgetPwd',
    name: 'ForgetPwd',
    component: () => import('@/views/login/ForgetPwd.vue'),
    meta: { title: '' },
  },
  {
    path: '/pages/login/setPwd',
    name: 'SetPwd',
    component: () => import('@/views/login/SetPwd.vue'),
    meta: { title: '' },
  },
  {
    path: '/pages/notice/notice',
    name: 'Notice',
    component: () => import('@/views/other/Notice.vue'),
    meta: { title: '官方公告' },
  },
  // ===== 第8批：藏品流转与邀请链路（8 页）=====
  {
    path: '/pages/regift/regift',
    name: 'Regift',
    component: () => import('@/views/regift/Regift.vue'),
    meta: { title: '转赠' },
  },
  {
    path: '/pages/regift/record',
    name: 'RegiftRecord',
    component: () => import('@/views/regift/Record.vue'),
    meta: { title: '转赠记录' },
  },
  {
    path: '/pages/consignments/consignments',
    name: 'Consignments',
    component: () => import('@/views/consign/Consignments.vue'),
    meta: { title: '' },
  },
  {
    path: '/pages/consignments/myConsignment',
    name: 'MyConsignment',
    component: () => import('@/views/consign/MyConsignment.vue'),
    meta: { title: '我的寄售' },
  },
  {
    path: '/pages/consignments/sellRecord',
    name: 'SellRecord',
    component: () => import('@/views/consign/SellRecord.vue'),
    meta: { title: '售出记录' },
  },
  {
    path: '/pages/consignments/search',
    name: 'ConsignSearch',
    component: () => import('@/views/consign/Search.vue'),
    meta: { title: '' },
  },
  {
    path: '/pages/invitation/invitation',
    name: 'Invitation',
    component: () => import('@/views/invitation/Invitation.vue'),
    meta: { title: '邀请好友' },
  },
  {
    path: '/pages/invitation/invitationrecord',
    name: 'InvitationRecord',
    component: () => import('@/views/invitation/InvitationRecord.vue'),
    meta: { title: '邀请记录' },
  },
  {
    path: '/pages/rebate/rebateInviteDetail',
    name: 'RebateInviteDetail',
    component: () => import('@/views/rebate/RebateInviteDetail.vue'),
    meta: { title: '被邀请人清单' },
  },

  // ===== 第9批：抽奖活动与助力分享链路 =====
  {
    path: '/pages/lottery/lottery1',
    name: 'Lottery1',
    component: () => import('@/views/lottery/Lottery1.vue'),
    meta: { title: '抽奖' },
  },
  {
    path: '/pages/lottery/record',
    name: 'LotteryRecord',
    component: () => import('@/views/lottery/Record.vue'),
    meta: { title: '中奖记录' },
  },
  {
    path: '/pages/lottery/rule',
    name: 'LotteryRule',
    component: () => import('@/views/lottery/Rule.vue'),
    meta: { title: '活动规则' },
  },
  {
    path: '/pages/activity/record',
    name: 'ActivityRecord',
    component: () => import('@/views/activity/Record.vue'),
    meta: { title: '中签记录' },
  },
  {
    // 全民抽签发售（h5.kezhi.xyz 实测复刻，见 docs/08）
    path: '/pages/activity/draw',
    name: 'DrawActivity',
    component: () => import('@/views/draw/DrawActivity.vue'),
    meta: { title: '抽签' },
  },
  {
    path: '/pages/draw/communityShare/communityShare',
    name: 'CommunityShare',
    component: () => import('@/views/draw/CommunityShare.vue'),
    meta: { title: '分享' },
  },
  {
    path: '/pages/draw/shareCommunityGroup/shareCommunityGroup',
    name: 'ShareCommunityGroup',
    component: () => import('@/views/draw/ShareCommunityGroup.vue'),
    meta: { title: '分享' },
  },
  {
    path: '/pages/draw/InvitationFriendAssist/InvitationFriendAssist',
    name: 'InvitationFriendAssist',
    component: () => import('@/views/draw/InvitationFriendAssist.vue'),
    meta: { title: '邀请好友助力' },
  },
  {
    path: '/pages/draw/Leaderboard/Leaderboard',
    name: 'DrawLeaderboard',
    component: () => import('@/views/draw/Leaderboard.vue'),
    meta: { title: '参与人数' },
  },

  // ===== 第10批：公告详情·认证·K线·规则链路（8 页）=====
  {
    // 公告详情页（公告列表行点击进入，富文本正文，实测 id=54）
    path: '/pages/notice/noticeDetails',
    name: 'NoticeDetail',
    component: () => import('@/views/other/NoticeDetail.vue'),
    meta: { title: '公告详情' },
  },
  {
    // 公告搜索页（公告列表搜索框进入）
    path: '/pages/notice/search',
    name: 'NoticeSearch',
    component: () => import('@/views/other/NoticeSearch.vue'),
    meta: { title: '' },
  },
  {
    // 谣言曝光明页（谣言曝光 Tab 发表入口）
    path: '/pages/notice/sendRumor',
    name: 'SendRumor',
    component: () => import('@/views/other/SendRumor.vue'),
    meta: { title: '' },
  },
  {
    // 实名认证-已认证状态（我的-实名认证）
    path: '/pages/certification/certification',
    name: 'Certification',
    component: () => import('@/views/other/Certification.vue'),
    meta: { title: '' },
  },
  {
    // 认证结果-失败态
    path: '/pages/certification/certificationStatus',
    name: 'CertStatus',
    component: () => import('@/views/other/CertStatus.vue'),
    meta: { title: '认证结果' },
  },
  {
    // K线购买页
    path: '/pages/kline/buy',
    name: 'KlineBuy',
    component: () => import('@/views/other/KlineBuy.vue'),
    meta: { title: '' },
  },
  {
    // K线详情页
    path: '/pages/kline/info',
    name: 'KlineInfo',
    component: () => import('@/views/other/KlineInfo.vue'),
    meta: { title: '' },
  },
  {
    // 申购规则页（商品详情规则入口）
    path: '/pages/product/ruleDetail',
    name: 'RuleDetail',
    component: () => import('@/views/other/RuleDetail.vue'),
    meta: { title: '' },
  },

  // ===== 第11批：积分商城与活动空态链路（8 页）=====
  {
    // 积分商城（我的积分 + 兑换/详情入口，实测积分=0 空态）
    path: '/pages/shop/shop',
    name: 'ShopShop',
    component: () => import('@/views/other/ShopShop.vue'),
    meta: { title: '积分商城' },
  },
  {
    // 积分明细（全部/获取/消耗三 tab，实测空态）
    path: '/pages/shop/detailList',
    name: 'ShopDetailList',
    component: () => import('@/views/other/ShopDetailList.vue'),
    meta: { title: '积分明细' },
  },
  {
    // 兑换记录（实测空态）
    path: '/pages/shop/record',
    name: 'ShopRecord',
    component: () => import('@/views/other/ShopRecord.vue'),
    meta: { title: '兑换记录' },
  },
  {
    // 活动中心（最新活动/抽奖中心入口，实测空态）
    path: '/pages/activeSelected/activeSelected',
    name: 'ActiveSelected',
    component: () => import('@/views/other/ActiveSelected.vue'),
    meta: { title: '活动中心' },
  },
  {
    // 积分兑换（原站实测完全空白页）
    path: '/pages/shop/exchange',
    name: 'ShopExchange',
    component: () => import('@/views/other/ShopExchange.vue'),
    meta: { title: '' },
  },
  {
    // 中签结果（活动不存在，实测停留加载中）
    path: '/pages/draw/drawResult/drawResult',
    name: 'DrawResult',
    component: () => import('@/views/other/DrawResult.vue'),
    meta: { title: '中签结果' },
  },
  {
    // 新闻详情（实测 data:null，仅标题栏）
    path: '/pages/notice/newsDetails',
    name: 'NewsDetails',
    component: () => import('@/views/other/NewsDetails.vue'),
    meta: { title: '' },
  },
  {
    // 大师动态（实测 data:[]，深褐空页）
    path: '/pages/rank/masterRank',
    name: 'MasterRank',
    component: () => import('@/views/other/MasterRank.vue'),
    meta: { title: '' },
  },
  {
    // webview：登录页用户协议/隐私政策（原站外链 HTML 已本地化）
    path: '/pages/webview/webview',
    name: 'Webview',
    component: () => import('@/views/other/Webview.vue'),
    meta: { title: '' },
  },
  {
    // 市值排行榜（保留·示例数据版）
    path: '/pages/marketCapRanking/marketCapRanking',
    name: 'MarketCapRanking',
    component: () => import('@/views/other/MarketCapRanking.vue'),
    meta: { title: '市值排行' },
  },
  {
    // 谣言墙详情（保留·示例数据版）
    path: '/pages/notice/wallDetails',
    name: 'WallDetails',
    component: () => import('@/views/other/WallDetails.vue'),
    meta: { title: '谣言曝光' },
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

router.afterEach((to) => {
  document.title = to.meta?.title ? to.meta.title : '彪子文创'
})

export default router
