/**
 * 第一批「市场链路补全」页面的实测数据
 * 数据来源：原站登录态实测 API 快照 + 编译产物（见 docs/01、docs/02）
 */

import searchNiuji from '../assets/images/market/search_niuji.jpg'
import searchBaozhu from '../assets/images/market/search_baozhu.jpg'
import searchZhuque from '../assets/images/market/search_zhuque.jpg'
import searchYoulong from '../assets/images/market/search_youlong.jpg'
import searchFenghuang from '../assets/images/market/search_fenghuang.jpg'
import searchXiaoshenlong from '../assets/images/market/search_xiaoshenlong.jpg'
import searchJinlong from '../assets/images/market/search_jinlong.jpg'
import searchFeilong from '../assets/images/market/search_feilong.jpg'
import searchYifei from '../assets/images/market/search_yifeichongtian.jpg'
import searchLongzhilei from '../assets/images/market/search_longzhilei.jpg'

/** 搜索页默认展示的数字藏品列表（原站 /api/market/market/getMarketList goods_type=2 实测） */
export const SEARCH_GOODS = [
  { id: 63, name: '丑牛', total_num: 1146, price: '1000.00', img: searchNiuji },
  { id: 60, name: '子鼠', total_num: 100000, price: '20.00', img: searchBaozhu },
  { id: 59, name: '酉鸡', total_num: 1000, price: '1200.00', img: searchZhuque },
  { id: 58, name: '游龙', total_num: 6000, price: '258.00', img: searchYoulong },
  { id: 57, name: '酉鸡', total_num: 6666, price: '350.00', img: searchFenghuang },
  { id: 50, name: '亥猪', total_num: 50000, price: '128.00', img: searchXiaoshenlong },
  { id: 49, name: '辰龙', total_num: 2132, price: '2000.00', img: searchJinlong },
  { id: 48, name: '午马', total_num: 500, price: '6000.00', img: searchFeilong },
  { id: 47, name: '午马', total_num: 4000, price: '600.00', img: searchYifei },
  { id: 46, name: '巳蛇', total_num: 300000, price: '6', img: searchLongzhilei },
]

/** 分类管理页「我的分类」（原站 getSeries type=10 实测） */
export const MY_SERIES = [
  { name: '我的关注', id: -2 },
  { name: '推荐', id: -1 },
  { name: '全部', id: 0 },
]

/** 分类管理页「其他分类」（原站实测：getSeries type=20 与 customSeriesList 均返回空，
 *  页面「其他分类」下方为空——按原站行为留空，不臆造标签） */
export const OTHER_SERIES = []

/** 赠送记录（原站 /api/market/trade/tradingInformation status=4 page=1 实测） */
export const GIFT_RECORDS = [
  { code: 8279, total: 9000, time: '昨天' },
  { code: 7188, total: 9000, time: '昨天' },
  { code: 7056, total: 9000, time: '昨天' },
  { code: 2043, total: 3000, time: '昨天' },
  { code: 793, total: 3000, time: '昨天' },
  { code: 28161, total: 30000, time: '昨天' },
  { code: 21570, total: 30000, time: '昨天' },
  { code: 19574, total: 30000, time: '昨天' },
  { code: 9414, total: 30000, time: '昨天' },
  { code: 8079, total: 30000, time: '昨天' },
  { code: 3343, total: 30000, time: '昨天' },
]
