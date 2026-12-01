/**
 * 示例数据模块 —— 供保留的两个示例页使用（市值排行、谣言曝光）
 * 图片全部复用项目内从原站下载的真实藏品图，不引入外部资源。
 */
import baozhu from '@/assets/images/rank/baozhu.jpg'
import longzhilei from '@/assets/images/rank/longzhilei.jpg'
import nvda from '@/assets/images/rank/nvda.jpg'
import xiaoxiaoshenlong from '@/assets/images/rank/xiaoxiaoshenlong.jpg'
import yifeichongtian from '@/assets/images/rank/yifeichongtian.jpg'
import fenghuang from '@/assets/images/rank/fenghuang.jpg'
import youlong from '@/assets/images/rank/youlong.jpg'
import zhuque from '@/assets/images/rank/zhuque.jpg'
import jinlongxianshi from '@/assets/images/rank/jinlongxianshi.jpg'
import shenwangzhousi from '@/assets/images/rank/shenwangzhousi.jpg'
import niuqichongtian from '@/assets/images/rank/niuqichongtian.jpg'
import feilongzaitian from '@/assets/images/rank/feilongzaitian.jpg'
import qbanlong from '@/assets/images/goods_qbanlong.jpg'
import colKungfu from '@/assets/images/assets/col_kungfu.jpg'

/** 藏品/商品示例库（供市值排行复用） */
export const SAMPLE_GOODS = [
  { id: 1, name: '辰龙', image: qbanlong, total: 10000, flux: 6200, price: '298.00', series: '神龙系列', level: 'SSR' },
  { id: 2, name: '子鼠', image: baozhu, total: 100000, flux: 53018, price: '25.00', series: '龙珠系列', level: 'SR' },
  { id: 3, name: '酉鸡', image: fenghuang, total: 6666, flux: 6666, price: '350.00', series: '神兽系列', level: 'SSR' },
  { id: 4, name: '游龙', image: youlong, total: 6000, flux: 4224, price: '258.00', series: '神兽系列', level: 'SR' },
  { id: 5, name: '巳蛇', image: longzhilei, total: 300000, flux: 178456, price: '5.00', series: '龙珠系列', level: 'R' },
  { id: 6, name: '亥猪', image: xiaoxiaoshenlong, total: 50000, flux: 20569, price: '128.00', series: '神龙系列', level: 'SR' },
  { id: 7, name: '午马', image: yifeichongtian, total: 4000, flux: 200, price: '600.00', series: '瑞兽系列', level: 'SSR' },
  { id: 8, name: '酉鸡', image: zhuque, total: 11000, flux: 250, price: '1200.00', series: '神兽系列', level: 'SSR' },
  { id: 9, name: '辰龙', image: jinlongxianshi, total: 2132, flux: 1800, price: '2000.00', series: '神龙系列', level: 'UR' },
  { id: 10, name: '戌狗', image: shenwangzhousi, total: 600, flux: 600, price: '1000.00', series: '神话系列', level: 'UR' },
  { id: 11, name: '丑牛', image: niuqichongtian, total: 1146, flux: 799, price: '1000.00', series: '瑞兽系列', level: 'SSR' },
  { id: 12, name: '午马', image: feilongzaitian, total: 500, flux: 500, price: '6000.00', series: '神龙系列', level: 'UR' },
  { id: 13, name: '戌狗', image: nvda, total: 50000, flux: 50000, price: '10.00', series: '科技系列', level: 'R' },
  { id: 14, name: '寅虎', image: colKungfu, total: 50000, flux: 32000, price: '88.00', series: '潮流系列', level: 'SR' },
]

/** 市值排行榜数据（按市值降序） */
export const MARKET_CAP_RANK = [...SAMPLE_GOODS]
  .map((g) => ({ ...g, marketCap: Math.round(Number(g.price) * g.flux) }))
  .sort((a, b) => b.marketCap - a.marketCap)

/** 谣言墙详情示例 */
export const WALL_DETAILS = {
  title: '关于近期场外交易诈骗风险的提醒',
  tag: '谣言曝光',
  time: '2026-11-27 10:30',
  author: '彪子文创官方',
  paragraphs: [
    '近期发现有不法分子以"高价回收藏品""内部渠道抢购"等名义，诱导用户进行场外交易并实施诈骗。平台郑重提醒：',
    '一、本平台不支持任何形式的场外交易，所有藏品交易请通过官方市场进行。',
    '二、请勿轻信任何非官方渠道的"保本回购""稳赚不赔"承诺。',
    '三、如遇到疑似诈骗行为，请第一时间联系官方客服并提供相关证据。',
  ],
}
