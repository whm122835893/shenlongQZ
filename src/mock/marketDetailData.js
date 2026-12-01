import mktFenghuang from '../assets/images/market/goods_fenghuang.jpg'
import mktXiaoxiaoshenlong from '../assets/images/market/goods_xiaoxiaoshenlong.jpg'
import mktJinlong from '../assets/images/market/goods_jinlong.jpg'
import mktFeilong from '../assets/images/market/goods_feilong.jpg'
import mktYifeichongtian from '../assets/images/market/goods_yifeichongtian.jpg'
import mktLongzhilei from '../assets/images/market/goods_longzhilei.jpg'

/**
 * 市场详情页（/pages/market/marketGoodsList）Mock 数据
 * 全部字段取自原站 API 实测快照（2026-11-28，账号 17587881293）
 * 实测接口：
 *   POST /api/market/market/marketGoodsDetail            藏品详情
 *   POST /api/market/market/getMarketGoodsListByGoodsId  寄售挂单列表
 *   POST /api/market/trade/tradingInformation            成交记录 + 今日成交汇总
 *   POST /api/market/trade/begBuyList                    求购列表（实测为空）
 *   POST /api/market/trade/PrepaymentListMain            委托列表（实测为空）
 *   POST /api/index/afficheList                          相关公告（search=藏品名）
 */


/** 藏品详情（id → marketGoodsDetail.data；龙之泪 id=46 原站实测返回空数组，页面显示"该藏品不存在"） */
export const GOODS_DETAIL = {
  47: {
    id: 47,
    name: "一飞冲天",
    total_num: 4000,
    flux: 200,
    reprice_limit: "600.00",
    soldout: 0,
    is_like: 0,
    sell: 0,
    buy: 0,
    max_price: 0,
    batch_pay: 1,
    batch_pay_num: 2,
    is_img_diff: 0,
    release_time: 1795753860,
    listimg: mktYifeichongtian,
    main_image: mktYifeichongtian,
    series: { id: 11, name: "龙腾马跃", pattern: 1, resale_status: 0 },
  },
  48: {
    id: 48,
    name: "飞龙在天",
    total_num: 500,
    flux: 500,
    reprice_limit: "6000.00",
    soldout: 0,
    is_like: 0,
    sell: 0,
    buy: 0,
    max_price: 0,
    batch_pay: 1,
    batch_pay_num: 9,
    is_img_diff: 0,
    release_time: 1795753980,
    listimg: mktFeilong,
    main_image: mktFeilong,
    series: { id: 11, name: "龙腾马跃", pattern: 1, resale_status: 0 },
  },
  49: {
    id: 49,
    name: "金龙现世",
    total_num: 2132,
    flux: 1800,
    reprice_limit: "2000.00",
    soldout: 0,
    is_like: 0,
    sell: 0,
    buy: 0,
    max_price: 0,
    batch_pay: 1,
    batch_pay_num: 9,
    is_img_diff: 0,
    release_time: 1795763460,
    listimg: mktJinlong,
    main_image: mktJinlong,
    series: { id: 11, name: "龙腾马跃", pattern: 1, resale_status: 0 },
  },
  50: {
    id: 50,
    name: "小小神龙",
    total_num: 50000,
    flux: 32568,
    reprice_limit: "128.00",
    soldout: 0,
    is_like: 0,
    sell: 24,
    buy: 0,
    max_price: 128,
    batch_pay: 1,
    batch_pay_num: 3,
    is_img_diff: 0,
    release_time: 1795763520,
    listimg: mktXiaoxiaoshenlong,
    main_image: mktXiaoxiaoshenlong,
    series: { id: 11, name: "龙腾马跃", pattern: 1, resale_status: 0 },
  },
  51: {
    id: 51,
    name: "凤凰",
    total_num: 6666,
    flux: 6666,
    reprice_limit: "350.00",
    soldout: 0,
    is_like: 0,
    sell: 0,
    buy: 0,
    max_price: 0,
    batch_pay: 1,
    batch_pay_num: 9,
    is_img_diff: 0,
    release_time: 1795770960,
    listimg: mktFenghuang,
    main_image: mktFenghuang,
    series: { id: 11, name: "龙腾马跃", pattern: 1, resale_status: 0 },
  },
}

/** 寄售挂单列表（id → getMarketGoodsListByGoodsId.data.list；实测仅小小神龙 id=50 有挂单） */
export const SELL_LISTS = {
  50: [{"id": 68761, "collection_code": 24896, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 4, "income_type": ["huifu"], "createtime": 1795846764, "img": "", "name": ""}, {"id": 68765, "collection_code": 41788, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795846764, "img": "", "name": ""}, {"id": 68766, "collection_code": 44865, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795846764, "img": "", "name": ""}, {"id": 68767, "collection_code": 48175, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795846764, "img": "", "name": ""}, {"id": 68768, "collection_code": 48706, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795846764, "img": "", "name": ""}, {"id": 68769, "collection_code": 49207, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795846764, "img": "", "name": ""}, {"id": 69149, "collection_code": 2145, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795847753, "img": "", "name": ""}, {"id": 69150, "collection_code": 3452, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795847753, "img": "", "name": ""}, {"id": 69151, "collection_code": 9050, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795847753, "img": "", "name": ""}, {"id": 69152, "collection_code": 9813, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795847753, "img": "", "name": ""}, {"id": 69153, "collection_code": 14711, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795847753, "img": "", "name": ""}, {"id": 69154, "collection_code": 14719, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795847753, "img": "", "name": ""}, {"id": 69155, "collection_code": 20057, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795847753, "img": "", "name": ""}, {"id": 69156, "collection_code": 20335, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795847753, "img": "", "name": ""}, {"id": 69157, "collection_code": 20853, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795847753, "img": "", "name": ""}, {"id": 69158, "collection_code": 22897, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795847753, "img": "", "name": ""}, {"id": 69159, "collection_code": 27499, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795847753, "img": "", "name": ""}, {"id": 69160, "collection_code": 31090, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795847753, "img": "", "name": ""}, {"id": 69161, "collection_code": 33887, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795847753, "img": "", "name": ""}, {"id": 69162, "collection_code": 34165, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795847753, "img": "", "name": ""}, {"id": 69163, "collection_code": 34420, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795847753, "img": "", "name": ""}, {"id": 69164, "collection_code": 43110, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795847753, "img": "", "name": ""}, {"id": 69165, "collection_code": 46425, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795847753, "img": "", "name": ""}, {"id": 69166, "collection_code": 48255, "price": 128, "total_num": 50000, "series_id": 11, "is_img_diff": 0, "status": 1, "income_type": ["huifu"], "createtime": 1795847753, "img": "", "name": ""}],
}

/** 成交记录 + 今日汇总（id → tradingInformation.data） */
export const DEAL_DATA = {
  47: {
    list: [{"price": "600.00", "goods_id": 47, "goods_name": "一飞冲天", "goods_cover_image": "/uploads/20261127/ec6d1383b4ceda582b1807ab29ae5f47.jpg", "time": "50分钟前", "user_collection_id": 1238992, "time_raw": 1795845986, "collection_code": 902, "total_num": 4000, "pay_text": 0}, {"price": "600.00", "goods_id": 47, "goods_name": "一飞冲天", "goods_cover_image": "/uploads/20261127/ec6d1383b4ceda582b1807ab29ae5f47.jpg", "time": "19小时前", "user_collection_id": 1241035, "time_raw": 1795777685, "collection_code": 2945, "total_num": 4000, "pay_text": 0}, {"price": "600.00", "goods_id": 47, "goods_name": "一飞冲天", "goods_cover_image": "/uploads/20261127/ec6d1383b4ceda582b1807ab29ae5f47.jpg", "time": "19小时前", "user_collection_id": 1238258, "time_raw": 1795777436, "collection_code": 168, "total_num": 4000, "pay_text": 0}, {"price": "600.00", "goods_id": 47, "goods_name": "一飞冲天", "goods_cover_image": "/uploads/20261127/ec6d1383b4ceda582b1807ab29ae5f47.jpg", "time": "19小时前", "user_collection_id": 1242082, "time_raw": 1795777357, "collection_code": 3992, "total_num": 4000, "pay_text": 0}, {"price": "600.00", "goods_id": 47, "goods_name": "一飞冲天", "goods_cover_image": "/uploads/20261127/ec6d1383b4ceda582b1807ab29ae5f47.jpg", "time": "19小时前", "user_collection_id": 1239104, "time_raw": 1795777342, "collection_code": 1014, "total_num": 4000, "pay_text": 0}, {"price": "600.00", "goods_id": 47, "goods_name": "一飞冲天", "goods_cover_image": "/uploads/20261127/ec6d1383b4ceda582b1807ab29ae5f47.jpg", "time": "19小时前", "user_collection_id": 1240511, "time_raw": 1795777322, "collection_code": 2421, "total_num": 4000, "pay_text": 0}, {"price": "600.00", "goods_id": 47, "goods_name": "一飞冲天", "goods_cover_image": "/uploads/20261127/ec6d1383b4ceda582b1807ab29ae5f47.jpg", "time": "19小时前", "user_collection_id": 1238288, "time_raw": 1795777322, "collection_code": 198, "total_num": 4000, "pay_text": 0}, {"price": "600.00", "goods_id": 47, "goods_name": "一飞冲天", "goods_cover_image": "/uploads/20261127/ec6d1383b4ceda582b1807ab29ae5f47.jpg", "time": "19小时前", "user_collection_id": 1239784, "time_raw": 1795777322, "collection_code": 1694, "total_num": 4000, "pay_text": 0}, {"price": "600.00", "goods_id": 47, "goods_name": "一飞冲天", "goods_cover_image": "/uploads/20261127/ec6d1383b4ceda582b1807ab29ae5f47.jpg", "time": "19小时前", "user_collection_id": 1239365, "time_raw": 1795777322, "collection_code": 1275, "total_num": 4000, "pay_text": 0}, {"price": "600.00", "goods_id": 47, "goods_name": "一飞冲天", "goods_cover_image": "/uploads/20261127/ec6d1383b4ceda582b1807ab29ae5f47.jpg", "time": "19小时前", "user_collection_id": 1239553, "time_raw": 1795777322, "collection_code": 1463, "total_num": 4000, "pay_text": 0}, {"price": "600.00", "goods_id": 47, "goods_name": "一飞冲天", "goods_cover_image": "/uploads/20261127/ec6d1383b4ceda582b1807ab29ae5f47.jpg", "time": "19小时前", "user_collection_id": 1240698, "time_raw": 1795777321, "collection_code": 2608, "total_num": 4000, "pay_text": 0}, {"price": "600.00", "goods_id": 47, "goods_name": "一飞冲天", "goods_cover_image": "/uploads/20261127/ec6d1383b4ceda582b1807ab29ae5f47.jpg", "time": "19小时前", "user_collection_id": 1239506, "time_raw": 1795777321, "collection_code": 1416, "total_num": 4000, "pay_text": 0}, {"price": "600.00", "goods_id": 47, "goods_name": "一飞冲天", "goods_cover_image": "/uploads/20261127/ec6d1383b4ceda582b1807ab29ae5f47.jpg", "time": "19小时前", "user_collection_id": 1241757, "time_raw": 1795777321, "collection_code": 3667, "total_num": 4000, "pay_text": 0}, {"price": "600.00", "goods_id": 47, "goods_name": "一飞冲天", "goods_cover_image": "/uploads/20261127/ec6d1383b4ceda582b1807ab29ae5f47.jpg", "time": "19小时前", "user_collection_id": 1240881, "time_raw": 1795777321, "collection_code": 2791, "total_num": 4000, "pay_text": 0}, {"price": "600.00", "goods_id": 47, "goods_name": "一飞冲天", "goods_cover_image": "/uploads/20261127/ec6d1383b4ceda582b1807ab29ae5f47.jpg", "time": "19小时前", "user_collection_id": 1238555, "time_raw": 1795777320, "collection_code": 465, "total_num": 4000, "pay_text": 0}, {"price": "600.00", "goods_id": 47, "goods_name": "一飞冲天", "goods_cover_image": "/uploads/20261127/ec6d1383b4ceda582b1807ab29ae5f47.jpg", "time": "19小时前", "user_collection_id": 1238970, "time_raw": 1795777320, "collection_code": 880, "total_num": 4000, "pay_text": 0}, {"price": "600.00", "goods_id": 47, "goods_name": "一飞冲天", "goods_cover_image": "/uploads/20261127/ec6d1383b4ceda582b1807ab29ae5f47.jpg", "time": "19小时前", "user_collection_id": 1241452, "time_raw": 1795777320, "collection_code": 3362, "total_num": 4000, "pay_text": 0}, {"price": "600.00", "goods_id": 47, "goods_name": "一飞冲天", "goods_cover_image": "/uploads/20261127/ec6d1383b4ceda582b1807ab29ae5f47.jpg", "time": "19小时前", "user_collection_id": 1240190, "time_raw": 1795777320, "collection_code": 2100, "total_num": 4000, "pay_text": 0}, {"price": "600.00", "goods_id": 47, "goods_name": "一飞冲天", "goods_cover_image": "/uploads/20261127/ec6d1383b4ceda582b1807ab29ae5f47.jpg", "time": "19小时前", "user_collection_id": 1240139, "time_raw": 1795777320, "collection_code": 2049, "total_num": 4000, "pay_text": 0}, {"price": "600.00", "goods_id": 47, "goods_name": "一飞冲天", "goods_cover_image": "/uploads/20261127/ec6d1383b4ceda582b1807ab29ae5f47.jpg", "time": "19小时前", "user_collection_id": 1239092, "time_raw": 1795777320, "collection_code": 1002, "total_num": 4000, "pay_text": 0}],
    transaction_record_number: 589,
    current_buying: 0,
    current_consignment: 0,
    floor_price: 0,
    today_amount: 600,
    today_volume: 1,
    today_highest_price: 600,
    today_lowest_price: 600,
  },
  48: {
    list: [{"price": "6000.00", "goods_id": 48, "goods_name": "飞龙在天", "goods_cover_image": "/uploads/20261127/f4619f4fd863a1f1d376aa26b259a4e4.jpg", "time": "13小时前", "user_collection_id": 1242286, "time_raw": 1795799717, "collection_code": 196, "total_num": 500, "pay_text": 0}, {"price": "5888.00", "goods_id": 48, "goods_name": "飞龙在天", "goods_cover_image": "/uploads/20261127/f4619f4fd863a1f1d376aa26b259a4e4.jpg", "time": "18小时前", "user_collection_id": 1242489, "time_raw": 1795780996, "collection_code": 399, "total_num": 500, "pay_text": 0}, {"price": "5999.00", "goods_id": 48, "goods_name": "飞龙在天", "goods_cover_image": "/uploads/20261127/f4619f4fd863a1f1d376aa26b259a4e4.jpg", "time": "18小时前", "user_collection_id": 1242212, "time_raw": 1795780918, "collection_code": 122, "total_num": 500, "pay_text": 0}, {"price": "6000.00", "goods_id": 48, "goods_name": "飞龙在天", "goods_cover_image": "/uploads/20261127/f4619f4fd863a1f1d376aa26b259a4e4.jpg", "time": "18小时前", "user_collection_id": 1242360, "time_raw": 1795780908, "collection_code": 270, "total_num": 500, "pay_text": 0}, {"price": "6000.00", "goods_id": 48, "goods_name": "飞龙在天", "goods_cover_image": "/uploads/20261127/f4619f4fd863a1f1d376aa26b259a4e4.jpg", "time": "18小时前", "user_collection_id": 1242446, "time_raw": 1795780908, "collection_code": 356, "total_num": 500, "pay_text": 0}, {"price": "6000.00", "goods_id": 48, "goods_name": "飞龙在天", "goods_cover_image": "/uploads/20261127/f4619f4fd863a1f1d376aa26b259a4e4.jpg", "time": "18小时前", "user_collection_id": 1242552, "time_raw": 1795780908, "collection_code": 462, "total_num": 500, "pay_text": 0}, {"price": "6000.00", "goods_id": 48, "goods_name": "飞龙在天", "goods_cover_image": "/uploads/20261127/f4619f4fd863a1f1d376aa26b259a4e4.jpg", "time": "18小时前", "user_collection_id": 1242262, "time_raw": 1795780908, "collection_code": 172, "total_num": 500, "pay_text": 0}, {"price": "6000.00", "goods_id": 48, "goods_name": "飞龙在天", "goods_cover_image": "/uploads/20261127/f4619f4fd863a1f1d376aa26b259a4e4.jpg", "time": "18小时前", "user_collection_id": 1242517, "time_raw": 1795780907, "collection_code": 427, "total_num": 500, "pay_text": 0}, {"price": "6000.00", "goods_id": 48, "goods_name": "飞龙在天", "goods_cover_image": "/uploads/20261127/f4619f4fd863a1f1d376aa26b259a4e4.jpg", "time": "18小时前", "user_collection_id": 1242184, "time_raw": 1795780907, "collection_code": 94, "total_num": 500, "pay_text": 0}, {"price": "6000.00", "goods_id": 48, "goods_name": "飞龙在天", "goods_cover_image": "/uploads/20261127/f4619f4fd863a1f1d376aa26b259a4e4.jpg", "time": "18小时前", "user_collection_id": 1242549, "time_raw": 1795780907, "collection_code": 459, "total_num": 500, "pay_text": 0}, {"price": "2988.00", "goods_id": 48, "goods_name": "飞龙在天", "goods_cover_image": "/uploads/20261127/f4619f4fd863a1f1d376aa26b259a4e4.jpg", "time": "19小时前", "user_collection_id": 1242162, "time_raw": 1795777357, "collection_code": 72, "total_num": 500, "pay_text": 0}, {"price": "3000.00", "goods_id": 48, "goods_name": "飞龙在天", "goods_cover_image": "/uploads/20261127/f4619f4fd863a1f1d376aa26b259a4e4.jpg", "time": "19小时前", "user_collection_id": 1242323, "time_raw": 1795777338, "collection_code": 233, "total_num": 500, "pay_text": 0}, {"price": "3000.00", "goods_id": 48, "goods_name": "飞龙在天", "goods_cover_image": "/uploads/20261127/f4619f4fd863a1f1d376aa26b259a4e4.jpg", "time": "19小时前", "user_collection_id": 1242092, "time_raw": 1795777332, "collection_code": 2, "total_num": 500, "pay_text": 0}, {"price": "2999.00", "goods_id": 48, "goods_name": "飞龙在天", "goods_cover_image": "/uploads/20261127/f4619f4fd863a1f1d376aa26b259a4e4.jpg", "time": "23小时前", "user_collection_id": 1242392, "time_raw": 1795763681, "collection_code": 302, "total_num": 500, "pay_text": 0}, {"price": "3000.00", "goods_id": 48, "goods_name": "飞龙在天", "goods_cover_image": "/uploads/20261127/f4619f4fd863a1f1d376aa26b259a4e4.jpg", "time": "23小时前", "user_collection_id": 1242176, "time_raw": 1795762922, "collection_code": 86, "total_num": 500, "pay_text": 0}, {"price": "3000.00", "goods_id": 48, "goods_name": "飞龙在天", "goods_cover_image": "/uploads/20261127/f4619f4fd863a1f1d376aa26b259a4e4.jpg", "time": "23小时前", "user_collection_id": 1242283, "time_raw": 1795762921, "collection_code": 193, "total_num": 500, "pay_text": 0}, {"price": "3000.00", "goods_id": 48, "goods_name": "飞龙在天", "goods_cover_image": "/uploads/20261127/f4619f4fd863a1f1d376aa26b259a4e4.jpg", "time": "23小时前", "user_collection_id": 1242576, "time_raw": 1795762921, "collection_code": 486, "total_num": 500, "pay_text": 0}, {"price": "3000.00", "goods_id": 48, "goods_name": "飞龙在天", "goods_cover_image": "/uploads/20261127/f4619f4fd863a1f1d376aa26b259a4e4.jpg", "time": "23小时前", "user_collection_id": 1242226, "time_raw": 1795762921, "collection_code": 136, "total_num": 500, "pay_text": 0}, {"price": "3000.00", "goods_id": 48, "goods_name": "飞龙在天", "goods_cover_image": "/uploads/20261127/f4619f4fd863a1f1d376aa26b259a4e4.jpg", "time": "23小时前", "user_collection_id": 1242168, "time_raw": 1795762921, "collection_code": 78, "total_num": 500, "pay_text": 0}, {"price": "3000.00", "goods_id": 48, "goods_name": "飞龙在天", "goods_cover_image": "/uploads/20261127/f4619f4fd863a1f1d376aa26b259a4e4.jpg", "time": "23小时前", "user_collection_id": 1242563, "time_raw": 1795762921, "collection_code": 473, "total_num": 500, "pay_text": 0}],
    transaction_record_number: 75,
    current_buying: 0,
    current_consignment: 0,
    floor_price: 0,
    today_amount: 6000,
    today_volume: 1,
    today_highest_price: 6000,
    today_lowest_price: 6000,
  },
  49: {
    list: [{"price": "2000.00", "goods_id": 49, "goods_name": "金龙现世", "goods_cover_image": "/uploads/20261127/68f36c44034985c14b6f2c402c620ddc.jpg", "time": "13小时前", "user_collection_id": 1243772, "time_raw": 1795799708, "collection_code": 1182, "total_num": 2132, "pay_text": 0}, {"price": "2000.00", "goods_id": 49, "goods_name": "金龙现世", "goods_cover_image": "/uploads/20261127/68f36c44034985c14b6f2c402c620ddc.jpg", "time": "13小时前", "user_collection_id": 1243881, "time_raw": 1795799706, "collection_code": 1291, "total_num": 2132, "pay_text": 0}, {"price": "2000.00", "goods_id": 49, "goods_name": "金龙现世", "goods_cover_image": "/uploads/20261127/68f36c44034985c14b6f2c402c620ddc.jpg", "time": "13小时前", "user_collection_id": 1243976, "time_raw": 1795799706, "collection_code": 1386, "total_num": 2132, "pay_text": 0}, {"price": "2000.00", "goods_id": 49, "goods_name": "金龙现世", "goods_cover_image": "/uploads/20261127/68f36c44034985c14b6f2c402c620ddc.jpg", "time": "15小时前", "user_collection_id": 1244085, "time_raw": 1795793661, "collection_code": 1495, "total_num": 2132, "pay_text": 0}, {"price": "2000.00", "goods_id": 49, "goods_name": "金龙现世", "goods_cover_image": "/uploads/20261127/68f36c44034985c14b6f2c402c620ddc.jpg", "time": "18小时前", "user_collection_id": 1244541, "time_raw": 1795783842, "collection_code": 1951, "total_num": 2132, "pay_text": 0}, {"price": "2000.00", "goods_id": 49, "goods_name": "金龙现世", "goods_cover_image": "/uploads/20261127/68f36c44034985c14b6f2c402c620ddc.jpg", "time": "18小时前", "user_collection_id": 1244541, "time_raw": 1795781091, "collection_code": 1951, "total_num": 2132, "pay_text": 0}, {"price": "2000.00", "goods_id": 49, "goods_name": "金龙现世", "goods_cover_image": "/uploads/20261127/68f36c44034985c14b6f2c402c620ddc.jpg", "time": "18小时前", "user_collection_id": 1244596, "time_raw": 1795780891, "collection_code": 2006, "total_num": 2132, "pay_text": 0}, {"price": "2000.00", "goods_id": 49, "goods_name": "金龙现世", "goods_cover_image": "/uploads/20261127/68f36c44034985c14b6f2c402c620ddc.jpg", "time": "18小时前", "user_collection_id": 1242852, "time_raw": 1795780891, "collection_code": 262, "total_num": 2132, "pay_text": 0}, {"price": "2000.00", "goods_id": 49, "goods_name": "金龙现世", "goods_cover_image": "/uploads/20261127/68f36c44034985c14b6f2c402c620ddc.jpg", "time": "18小时前", "user_collection_id": 1243416, "time_raw": 1795780888, "collection_code": 826, "total_num": 2132, "pay_text": 0}, {"price": "2000.00", "goods_id": 49, "goods_name": "金龙现世", "goods_cover_image": "/uploads/20261127/68f36c44034985c14b6f2c402c620ddc.jpg", "time": "18小时前", "user_collection_id": 1243341, "time_raw": 1795780887, "collection_code": 751, "total_num": 2132, "pay_text": 0}, {"price": "2000.00", "goods_id": 49, "goods_name": "金龙现世", "goods_cover_image": "/uploads/20261127/68f36c44034985c14b6f2c402c620ddc.jpg", "time": "18小时前", "user_collection_id": 1242972, "time_raw": 1795780887, "collection_code": 382, "total_num": 2132, "pay_text": 0}, {"price": "2000.00", "goods_id": 49, "goods_name": "金龙现世", "goods_cover_image": "/uploads/20261127/68f36c44034985c14b6f2c402c620ddc.jpg", "time": "18小时前", "user_collection_id": 1243246, "time_raw": 1795780887, "collection_code": 656, "total_num": 2132, "pay_text": 0}, {"price": "2000.00", "goods_id": 49, "goods_name": "金龙现世", "goods_cover_image": "/uploads/20261127/68f36c44034985c14b6f2c402c620ddc.jpg", "time": "18小时前", "user_collection_id": 1244499, "time_raw": 1795780884, "collection_code": 1909, "total_num": 2132, "pay_text": 0}, {"price": "2000.00", "goods_id": 49, "goods_name": "金龙现世", "goods_cover_image": "/uploads/20261127/68f36c44034985c14b6f2c402c620ddc.jpg", "time": "18小时前", "user_collection_id": 1243695, "time_raw": 1795780880, "collection_code": 1105, "total_num": 2132, "pay_text": 0}, {"price": "2000.00", "goods_id": 49, "goods_name": "金龙现世", "goods_cover_image": "/uploads/20261127/68f36c44034985c14b6f2c402c620ddc.jpg", "time": "18小时前", "user_collection_id": 1244132, "time_raw": 1795780880, "collection_code": 1542, "total_num": 2132, "pay_text": 0}, {"price": "2000.00", "goods_id": 49, "goods_name": "金龙现世", "goods_cover_image": "/uploads/20261127/68f36c44034985c14b6f2c402c620ddc.jpg", "time": "18小时前", "user_collection_id": 1242919, "time_raw": 1795780877, "collection_code": 329, "total_num": 2132, "pay_text": 0}, {"price": "2000.00", "goods_id": 49, "goods_name": "金龙现世", "goods_cover_image": "/uploads/20261127/68f36c44034985c14b6f2c402c620ddc.jpg", "time": "18小时前", "user_collection_id": 1244376, "time_raw": 1795780877, "collection_code": 1786, "total_num": 2132, "pay_text": 0}, {"price": "2000.00", "goods_id": 49, "goods_name": "金龙现世", "goods_cover_image": "/uploads/20261127/68f36c44034985c14b6f2c402c620ddc.jpg", "time": "18小时前", "user_collection_id": 1244516, "time_raw": 1795780873, "collection_code": 1926, "total_num": 2132, "pay_text": 0}, {"price": "2000.00", "goods_id": 49, "goods_name": "金龙现世", "goods_cover_image": "/uploads/20261127/68f36c44034985c14b6f2c402c620ddc.jpg", "time": "18小时前", "user_collection_id": 1244103, "time_raw": 1795780873, "collection_code": 1513, "total_num": 2132, "pay_text": 0}, {"price": "2000.00", "goods_id": 49, "goods_name": "金龙现世", "goods_cover_image": "/uploads/20261127/68f36c44034985c14b6f2c402c620ddc.jpg", "time": "18小时前", "user_collection_id": 1244592, "time_raw": 1795780873, "collection_code": 2002, "total_num": 2132, "pay_text": 0}],
    transaction_record_number: 228,
    current_buying: 0,
    current_consignment: 0,
    floor_price: 0,
    today_amount: 6000,
    today_volume: 3,
    today_highest_price: 2000,
    today_lowest_price: 2000,
  },
  50: {
    list: [{"price": "128.00", "goods_id": 50, "goods_name": "小小神龙", "goods_cover_image": "/uploads/20261127/16cccf58396eb43867acf0378ae2cfa9.jpg", "time": "5秒之前", "user_collection_id": 1274795, "time_raw": 1795847875, "collection_code": 30073, "total_num": 50000, "pay_text": 0}, {"price": "128.00", "goods_id": 50, "goods_name": "小小神龙", "goods_cover_image": "/uploads/20261127/16cccf58396eb43867acf0378ae2cfa9.jpg", "time": "1分钟前", "user_collection_id": 1269574, "time_raw": 1795847816, "collection_code": 24852, "total_num": 50000, "pay_text": 0}, {"price": "128.00", "goods_id": 50, "goods_name": "小小神龙", "goods_cover_image": "/uploads/20261127/16cccf58396eb43867acf0378ae2cfa9.jpg", "time": "2分钟前", "user_collection_id": 1258229, "time_raw": 1795847756, "collection_code": 13507, "total_num": 50000, "pay_text": 0}, {"price": "128.00", "goods_id": 50, "goods_name": "小小神龙", "goods_cover_image": "/uploads/20261127/16cccf58396eb43867acf0378ae2cfa9.jpg", "time": "2分钟前", "user_collection_id": 1275499, "time_raw": 1795847739, "collection_code": 30777, "total_num": 50000, "pay_text": 0}, {"price": "128.00", "goods_id": 50, "goods_name": "小小神龙", "goods_cover_image": "/uploads/20261127/16cccf58396eb43867acf0378ae2cfa9.jpg", "time": "2分钟前", "user_collection_id": 1279855, "time_raw": 1795847739, "collection_code": 35133, "total_num": 50000, "pay_text": 0}, {"price": "128.00", "goods_id": 50, "goods_name": "小小神龙", "goods_cover_image": "/uploads/20261127/16cccf58396eb43867acf0378ae2cfa9.jpg", "time": "2分钟前", "user_collection_id": 1284460, "time_raw": 1795847739, "collection_code": 39738, "total_num": 50000, "pay_text": 0}, {"price": "128.00", "goods_id": 50, "goods_name": "小小神龙", "goods_cover_image": "/uploads/20261127/16cccf58396eb43867acf0378ae2cfa9.jpg", "time": "2分钟前", "user_collection_id": 1281665, "time_raw": 1795847716, "collection_code": 36943, "total_num": 50000, "pay_text": 0}, {"price": "128.00", "goods_id": 50, "goods_name": "小小神龙", "goods_cover_image": "/uploads/20261127/16cccf58396eb43867acf0378ae2cfa9.jpg", "time": "2分钟前", "user_collection_id": 1283451, "time_raw": 1795847716, "collection_code": 38729, "total_num": 50000, "pay_text": 0}, {"price": "128.00", "goods_id": 50, "goods_name": "小小神龙", "goods_cover_image": "/uploads/20261127/16cccf58396eb43867acf0378ae2cfa9.jpg", "time": "2分钟前", "user_collection_id": 1289339, "time_raw": 1795847716, "collection_code": 44617, "total_num": 50000, "pay_text": 0}, {"price": "128.00", "goods_id": 50, "goods_name": "小小神龙", "goods_cover_image": "/uploads/20261127/16cccf58396eb43867acf0378ae2cfa9.jpg", "time": "3分钟前", "user_collection_id": 1262408, "time_raw": 1795847697, "collection_code": 17686, "total_num": 50000, "pay_text": 0}, {"price": "128.00", "goods_id": 50, "goods_name": "小小神龙", "goods_cover_image": "/uploads/20261127/16cccf58396eb43867acf0378ae2cfa9.jpg", "time": "3分钟前", "user_collection_id": 1257336, "time_raw": 1795847663, "collection_code": 12614, "total_num": 50000, "pay_text": 0}, {"price": "128.00", "goods_id": 50, "goods_name": "小小神龙", "goods_cover_image": "/uploads/20261127/16cccf58396eb43867acf0378ae2cfa9.jpg", "time": "3分钟前", "user_collection_id": 1266817, "time_raw": 1795847663, "collection_code": 22095, "total_num": 50000, "pay_text": 0}, {"price": "128.00", "goods_id": 50, "goods_name": "小小神龙", "goods_cover_image": "/uploads/20261127/16cccf58396eb43867acf0378ae2cfa9.jpg", "time": "3分钟前", "user_collection_id": 1269378, "time_raw": 1795847663, "collection_code": 24656, "total_num": 50000, "pay_text": 0}, {"price": "128.00", "goods_id": 50, "goods_name": "小小神龙", "goods_cover_image": "/uploads/20261127/16cccf58396eb43867acf0378ae2cfa9.jpg", "time": "4分钟前", "user_collection_id": 1254776, "time_raw": 1795847638, "collection_code": 10054, "total_num": 50000, "pay_text": 0}, {"price": "128.00", "goods_id": 50, "goods_name": "小小神龙", "goods_cover_image": "/uploads/20261127/16cccf58396eb43867acf0378ae2cfa9.jpg", "time": "4分钟前", "user_collection_id": 1250169, "time_raw": 1795847637, "collection_code": 5447, "total_num": 50000, "pay_text": 0}, {"price": "128.00", "goods_id": 50, "goods_name": "小小神龙", "goods_cover_image": "/uploads/20261127/16cccf58396eb43867acf0378ae2cfa9.jpg", "time": "4分钟前", "user_collection_id": 1253005, "time_raw": 1795847634, "collection_code": 8283, "total_num": 50000, "pay_text": 0}, {"price": "128.00", "goods_id": 50, "goods_name": "小小神龙", "goods_cover_image": "/uploads/20261127/16cccf58396eb43867acf0378ae2cfa9.jpg", "time": "4分钟前", "user_collection_id": 1268835, "time_raw": 1795847625, "collection_code": 24113, "total_num": 50000, "pay_text": 0}, {"price": "128.00", "goods_id": 50, "goods_name": "小小神龙", "goods_cover_image": "/uploads/20261127/16cccf58396eb43867acf0378ae2cfa9.jpg", "time": "5分钟前", "user_collection_id": 1262000, "time_raw": 1795847574, "collection_code": 17278, "total_num": 50000, "pay_text": 0}, {"price": "128.00", "goods_id": 50, "goods_name": "小小神龙", "goods_cover_image": "/uploads/20261127/16cccf58396eb43867acf0378ae2cfa9.jpg", "time": "5分钟前", "user_collection_id": 1250800, "time_raw": 1795847521, "collection_code": 6078, "total_num": 50000, "pay_text": 0}, {"price": "128.00", "goods_id": 50, "goods_name": "小小神龙", "goods_cover_image": "/uploads/20261127/16cccf58396eb43867acf0378ae2cfa9.jpg", "time": "5分钟前", "user_collection_id": 1248811, "time_raw": 1795847521, "collection_code": 4089, "total_num": 50000, "pay_text": 0}],
    transaction_record_number: 4292,
    current_buying: 0,
    current_consignment: 24,
    floor_price: 128,
    today_amount: 228948,
    today_volume: 1977,
    today_highest_price: 128,
    today_lowest_price: 100,
  },
  51: {
    list: [{"price": "350.00", "goods_id": 51, "goods_name": "凤凰", "goods_cover_image": "/uploads/20261127/3e497ae4e77b3f972cf530e52fcf8304.jpg", "time": "59分钟前", "user_collection_id": 1295235, "time_raw": 1795845403, "collection_code": 513, "total_num": 6666, "pay_text": 0}, {"price": "350.00", "goods_id": 51, "goods_name": "凤凰", "goods_cover_image": "/uploads/20261127/3e497ae4e77b3f972cf530e52fcf8304.jpg", "time": "1小时前", "user_collection_id": 1298040, "time_raw": 1795843980, "collection_code": 3318, "total_num": 6666, "pay_text": 0}, {"price": "350.00", "goods_id": 51, "goods_name": "凤凰", "goods_cover_image": "/uploads/20261127/3e497ae4e77b3f972cf530e52fcf8304.jpg", "time": "2小时前", "user_collection_id": 1300786, "time_raw": 1795840768, "collection_code": 6064, "total_num": 6666, "pay_text": 0}, {"price": "350.00", "goods_id": 51, "goods_name": "凤凰", "goods_cover_image": "/uploads/20261127/3e497ae4e77b3f972cf530e52fcf8304.jpg", "time": "2小时前", "user_collection_id": 1297213, "time_raw": 1795840181, "collection_code": 2491, "total_num": 6666, "pay_text": 0}, {"price": "350.00", "goods_id": 51, "goods_name": "凤凰", "goods_cover_image": "/uploads/20261127/3e497ae4e77b3f972cf530e52fcf8304.jpg", "time": "2小时前", "user_collection_id": 1295543, "time_raw": 1795839099, "collection_code": 821, "total_num": 6666, "pay_text": 0}, {"price": "350.00", "goods_id": 51, "goods_name": "凤凰", "goods_cover_image": "/uploads/20261127/3e497ae4e77b3f972cf530e52fcf8304.jpg", "time": "2小时前", "user_collection_id": 1300090, "time_raw": 1795838893, "collection_code": 5368, "total_num": 6666, "pay_text": 0}, {"price": "350.00", "goods_id": 51, "goods_name": "凤凰", "goods_cover_image": "/uploads/20261127/3e497ae4e77b3f972cf530e52fcf8304.jpg", "time": "3小时前", "user_collection_id": 1301383, "time_raw": 1795837812, "collection_code": 6661, "total_num": 6666, "pay_text": 0}, {"price": "350.00", "goods_id": 51, "goods_name": "凤凰", "goods_cover_image": "/uploads/20261127/3e497ae4e77b3f972cf530e52fcf8304.jpg", "time": "3小时前", "user_collection_id": 1299665, "time_raw": 1795837739, "collection_code": 4943, "total_num": 6666, "pay_text": 0}, {"price": "350.00", "goods_id": 51, "goods_name": "凤凰", "goods_cover_image": "/uploads/20261127/3e497ae4e77b3f972cf530e52fcf8304.jpg", "time": "3小时前", "user_collection_id": 1298725, "time_raw": 1795837664, "collection_code": 4003, "total_num": 6666, "pay_text": 0}, {"price": "350.00", "goods_id": 51, "goods_name": "凤凰", "goods_cover_image": "/uploads/20261127/3e497ae4e77b3f972cf530e52fcf8304.jpg", "time": "3小时前", "user_collection_id": 1301222, "time_raw": 1795837664, "collection_code": 6500, "total_num": 6666, "pay_text": 0}, {"price": "350.00", "goods_id": 51, "goods_name": "凤凰", "goods_cover_image": "/uploads/20261127/3e497ae4e77b3f972cf530e52fcf8304.jpg", "time": "3小时前", "user_collection_id": 1296403, "time_raw": 1795837664, "collection_code": 1681, "total_num": 6666, "pay_text": 0}, {"price": "350.00", "goods_id": 51, "goods_name": "凤凰", "goods_cover_image": "/uploads/20261127/3e497ae4e77b3f972cf530e52fcf8304.jpg", "time": "3小时前", "user_collection_id": 1296088, "time_raw": 1795836473, "collection_code": 1366, "total_num": 6666, "pay_text": 0}, {"price": "350.00", "goods_id": 51, "goods_name": "凤凰", "goods_cover_image": "/uploads/20261127/3e497ae4e77b3f972cf530e52fcf8304.jpg", "time": "5小时前", "user_collection_id": 1296904, "time_raw": 1795828735, "collection_code": 2182, "total_num": 6666, "pay_text": 0}, {"price": "350.00", "goods_id": 51, "goods_name": "凤凰", "goods_cover_image": "/uploads/20261127/3e497ae4e77b3f972cf530e52fcf8304.jpg", "time": "5小时前", "user_collection_id": 1300677, "time_raw": 1795828735, "collection_code": 5955, "total_num": 6666, "pay_text": 0}, {"price": "350.00", "goods_id": 51, "goods_name": "凤凰", "goods_cover_image": "/uploads/20261127/3e497ae4e77b3f972cf530e52fcf8304.jpg", "time": "13小时前", "user_collection_id": 1300448, "time_raw": 1795798898, "collection_code": 5726, "total_num": 6666, "pay_text": 0}, {"price": "350.00", "goods_id": 51, "goods_name": "凤凰", "goods_cover_image": "/uploads/20261127/3e497ae4e77b3f972cf530e52fcf8304.jpg", "time": "13小时前", "user_collection_id": 1298501, "time_raw": 1795798859, "collection_code": 3779, "total_num": 6666, "pay_text": 0}, {"price": "350.00", "goods_id": 51, "goods_name": "凤凰", "goods_cover_image": "/uploads/20261127/3e497ae4e77b3f972cf530e52fcf8304.jpg", "time": "13小时前", "user_collection_id": 1297367, "time_raw": 1795798848, "collection_code": 2645, "total_num": 6666, "pay_text": 0}, {"price": "350.00", "goods_id": 51, "goods_name": "凤凰", "goods_cover_image": "/uploads/20261127/3e497ae4e77b3f972cf530e52fcf8304.jpg", "time": "15小时前", "user_collection_id": 1299644, "time_raw": 1795793202, "collection_code": 4922, "total_num": 6666, "pay_text": 0}, {"price": "350.00", "goods_id": 51, "goods_name": "凤凰", "goods_cover_image": "/uploads/20261127/3e497ae4e77b3f972cf530e52fcf8304.jpg", "time": "15小时前", "user_collection_id": 1298110, "time_raw": 1795793017, "collection_code": 3388, "total_num": 6666, "pay_text": 0}, {"price": "350.00", "goods_id": 51, "goods_name": "凤凰", "goods_cover_image": "/uploads/20261127/3e497ae4e77b3f972cf530e52fcf8304.jpg", "time": "15小时前", "user_collection_id": 1300765, "time_raw": 1795792736, "collection_code": 6043, "total_num": 6666, "pay_text": 0}],
    transaction_record_number: 671,
    current_buying: 0,
    current_consignment: 0,
    floor_price: 0,
    today_amount: 5950,
    today_volume: 17,
    today_highest_price: 350,
    today_lowest_price: 350,
  },
}

/** 相关公告（藏品名 → afficheList.data，search=藏品名实测） */
export const AFFICHE_LISTS = {
  "小小神龙": {"total": 9, "per_page": 15, "current_page": 1, "last_page": 1, "data": [{"id": 53, "image": "", "title": "【彪子文创限价公告】《小小神龙》提升寄售限价！", "createtime": 1795843868, "type": "1", "url": "", "affiche_type": "限价公告"}, {"id": 52, "image": "", "title": "【彪子文创活动公告】“赤羽凌霄，朱雀衔珠。火韵流光，宝珠蕴吉，灵瑞相伴，好运自来！”《小小神龙》全网再创缤纷好运来活动开启！", "createtime": 1795843686, "type": "1", "url": "", "affiche_type": "活动公告"}, {"id": 47, "image": "", "title": "【彪子文创活动公告】《游龙》合成活动来袭！", "createtime": 1795784819, "type": "1", "url": "", "affiche_type": "活动公告"}, {"id": 39, "image": "", "title": "【彪子文创活动公告】《小小神龙》赋能空投活动！", "createtime": 1795779905, "type": "1", "url": "", "affiche_type": "活动公告"}, {"id": 38, "image": "", "title": "【彪子文创限价公告】《小小神龙》提升寄售限价！", "createtime": 1795777583, "type": "1", "url": "", "affiche_type": "限价公告"}, {"id": 33, "image": "", "title": "【彪子文创活动公告】《凤凰》合成活动来袭！（提前结束告）", "createtime": 1795774958, "type": "1", "url": "", "affiche_type": "活动公告"}, {"id": 25, "image": "", "title": "【彪子文创活动公告】《凤凰》合成活动来袭！", "createtime": 1795767881, "type": "1", "url": "", "affiche_type": "活动公告"}, {"id": 24, "image": "", "title": "【彪子文创寄售公告】《小小神龙》开启寄售！", "createtime": 1795766166, "type": "1", "url": "", "affiche_type": "寄售公告"}, {"id": 19, "image": "", "title": "【彪子文创活动公告】《小小神龙》赋能空投活动！", "createtime": 1795761991, "type": "1", "url": "", "affiche_type": "活动公告"}]},
  "凤凰": {"total": 6, "per_page": 15, "current_page": 1, "last_page": 1, "data": [{"id": 46, "image": "", "title": "【彪子文创活动公告】《神龙金卡》赋能空投活动！", "createtime": 1795784686, "type": "1", "url": "", "affiche_type": "活动公告"}, {"id": 44, "image": "", "title": "【彪子文创限价公告】《凤凰》提升寄售限价！", "createtime": 1795784161, "type": "1", "url": "", "affiche_type": "限价公告"}, {"id": 43, "image": "", "title": "【彪子文创寄售公告】《凤凰》开启寄售！（时间调整）", "createtime": 1795782739, "type": "1", "url": "", "affiche_type": "寄售公告"}, {"id": 34, "image": "", "title": "【彪子文创寄售公告】《凤凰》开启寄售！", "createtime": 1795775013, "type": "1", "url": "", "affiche_type": "寄售公告"}, {"id": 33, "image": "", "title": "【彪子文创活动公告】《凤凰》合成活动来袭！（提前结束告）", "createtime": 1795774958, "type": "1", "url": "", "affiche_type": "活动公告"}, {"id": 25, "image": "", "title": "【彪子文创活动公告】《凤凰》合成活动来袭！", "createtime": 1795767881, "type": "1", "url": "", "affiche_type": "活动公告"}]},
  "金龙现世": {"total": 8, "per_page": 15, "current_page": 1, "last_page": 1, "data": [{"id": 46, "image": "", "title": "【彪子文创活动公告】《神龙金卡》赋能空投活动！", "createtime": 1795784686, "type": "1", "url": "", "affiche_type": "活动公告"}, {"id": 41, "image": "", "title": "【彪子文创限价公告】《金龙现世》提升寄售限价！", "createtime": 1795779993, "type": "1", "url": "", "affiche_type": "限价公告"}, {"id": 39, "image": "", "title": "【彪子文创活动公告】《小小神龙》赋能空投活动！", "createtime": 1795779905, "type": "1", "url": "", "affiche_type": "活动公告"}, {"id": 35, "image": "", "title": "【彪子文创限价公告】《金龙现世》提升寄售限价！", "createtime": 1795775147, "type": "1", "url": "", "affiche_type": "限价公告"}, {"id": 28, "image": "", "title": "【彪子文创活动公告】《神秘卡片》赋能空投活动！", "createtime": 1795772058, "type": "1", "url": "", "affiche_type": "活动公告"}, {"id": 27, "image": "", "title": "【彪子文创寄售公告】《金龙现世》开启寄售！（时间调整）", "createtime": 1795771795, "type": "1", "url": "", "affiche_type": "寄售公告"}, {"id": 26, "image": "", "title": "【彪子文创寄售公告】《金龙现世》开启寄售！", "createtime": 1795768216, "type": "1", "url": "", "affiche_type": "寄售公告"}, {"id": 21, "image": "", "title": "【彪子文创活动公告】《金龙现世》合成活动来袭！", "createtime": 1795762743, "type": "1", "url": "", "affiche_type": "活动公告"}]},
  "飞龙在天": {"total": 9, "per_page": 15, "current_page": 1, "last_page": 1, "data": [{"id": 46, "image": "", "title": "【彪子文创活动公告】《神龙金卡》赋能空投活动！", "createtime": 1795784686, "type": "1", "url": "", "affiche_type": "活动公告"}, {"id": 40, "image": "", "title": "【彪子文创限价公告】《飞龙在天》提升寄售限价！", "createtime": 1795779964, "type": "1", "url": "", "affiche_type": "限价公告"}, {"id": 39, "image": "", "title": "【彪子文创活动公告】《小小神龙》赋能空投活动！", "createtime": 1795779905, "type": "1", "url": "", "affiche_type": "活动公告"}, {"id": 28, "image": "", "title": "【彪子文创活动公告】《神秘卡片》赋能空投活动！", "createtime": 1795772058, "type": "1", "url": "", "affiche_type": "活动公告"}, {"id": 23, "image": "", "title": "【彪子文创限价公告】《飞龙在天》提升寄售限价！", "createtime": 1795762887, "type": "1", "url": "", "affiche_type": "限价公告"}, {"id": 19, "image": "", "title": "【彪子文创活动公告】《小小神龙》赋能空投活动！", "createtime": 1795761991, "type": "1", "url": "", "affiche_type": "活动公告"}, {"id": 18, "image": "", "title": "【彪子文创寄售公告】《飞龙在天》开启寄售！", "createtime": 1795761501, "type": "1", "url": "", "affiche_type": "寄售公告"}, {"id": 16, "image": "", "title": "【彪子文创活动公告】《龙之泪》缤纷活动开启！（提前结束告）", "createtime": 1795760317, "type": "1", "url": "", "affiche_type": "活动公告"}, {"id": 14, "image": "", "title": "【彪子文创活动公告】《龙之泪》缤纷活动开启！", "createtime": 1795754668, "type": "1", "url": "", "affiche_type": "活动公告"}]},
  "一飞冲天": {"total": 8, "per_page": 15, "current_page": 1, "last_page": 1, "data": [{"id": 31, "image": "", "title": "【彪子文创活动公告】《暴富有道》合成活动来袭！", "createtime": 1795773669, "type": "1", "url": "", "affiche_type": "活动公告"}, {"id": 30, "image": "", "title": "【彪子文创限价公告】《一飞冲天》提升寄售限价！", "createtime": 1795773451, "type": "1", "url": "", "affiche_type": "限价公告"}, {"id": 22, "image": "", "title": "【彪子文创限价公告】《一飞冲天》提升寄售限价！", "createtime": 1795762862, "type": "1", "url": "", "affiche_type": "限价公告"}, {"id": 21, "image": "", "title": "【彪子文创活动公告】《金龙现世》合成活动来袭！", "createtime": 1795762743, "type": "1", "url": "", "affiche_type": "活动公告"}, {"id": 19, "image": "", "title": "【彪子文创活动公告】《小小神龙》赋能空投活动！", "createtime": 1795761991, "type": "1", "url": "", "affiche_type": "活动公告"}, {"id": 17, "image": "", "title": "【彪子文创寄售公告】《一飞冲天》开启寄售！", "createtime": 1795761032, "type": "1", "url": "", "affiche_type": "寄售公告"}, {"id": 16, "image": "", "title": "【彪子文创活动公告】《龙之泪》缤纷活动开启！（提前结束告）", "createtime": 1795760317, "type": "1", "url": "", "affiche_type": "活动公告"}, {"id": 14, "image": "", "title": "【彪子文创活动公告】《龙之泪》缤纷活动开启！", "createtime": 1795754668, "type": "1", "url": "", "affiche_type": "活动公告"}]},
}

/**
 * 寄售单详情（/pages/market/detail?id=挂单行id → POST /api/market/market/MarketDetail/ids/{id}）
 *
 * ⚠️ 正常态响应未能在原站实测：实测期间原站全部寄售单为空/已售出（POST 返回
 * {code:0, msg:"已售出", data:null}，页面 toast 后返回上一页）。以下正常态数据按
 * 编译产物（pages-market-detail.672da34f.js）的字段引用还原：
 *   info.id / img / name / price / goods_type / income_type / status / rush_status /
 *   normal_check / real_hash / redirect_url / series_name
 *   info.product（goods 详情，与 marketGoodsDetail.data 结构一致）
 *   info.user.nickname、info.user_collection.{collection_code, rz_code, user_hash, user_hash_text}
 * product 部分为小小神龙实测快照（/tmp/mock_detail50.json），user/user_collection 为按字段结构构造。
 * 挂单行数据来自寄售列表实测快照（id=68761, collection_code=24896）。
 */
export const MARKET_DETAIL = {
  id: 68761,
  img: '',
  name: '亥猪',
  price: '128.00',
  goods_type: 2,
  income_type: ['huifu'],
  status: 1,
  rush_status: 0,
  normal_check: '0',
  real_hash: '',
  redirect_url: '',
  series_name: '龙腾马跃',
  product: {
    id: 50,
    name: '亥猪',
    listimg: mktXiaoxiaoshenlong,
    main_image: mktXiaoxiaoshenlong,
    is_img_diff: 0,
    goods_type: 2,
    price: '128.00',
    total_num: 50000,
    sale_total_num: 50000,
    flux: 32568,
    reprice_limit: '128.00',
    is_like: 0,
    is_has: 0,
    release_time: 1795766166,
    batch: {},
    collectionlist: [],
  },
  user: { id: 50052, nickname: 'sl**88' },
  user_collection: {
    collection_code: 24896,
    rz_code: 'SL-CERT-2026-24896',
    user_hash: '0x9f3c8d21e4b7a056c8f11d24e9b30a4c5d7f8e21',
    user_hash_text: '0x9f3c...8e21',
  },
}
