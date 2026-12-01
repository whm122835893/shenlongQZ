# API 文档（Mock 接口契约）

> 本项目不依赖原站接口。所有接口由前端 Mock 层（`src/mock/index.js`）按原站实测响应结构实现。
> 统一响应结构：`{ "code": 1|0, "msg": "…", "time": "<unix秒>", "data": … }`，`code=1` 为成功。
> 统一请求头：`Content-Type: application/json`、`version: 3.0.1`、登录后携带 `token: <uuid>`。

## 已实现（Mock）

### 1. POST /api/user/login — 账号密码登录
| 项 | 值 |
|---|---|
| 入参 | `{ "account": "17587881293", "password": "whm981004" }` |
| 成功 | `data.userinfo`：id、username、nickname、mobile、avatar、score、inviter_code、token、user_id、expiretime、expires_in(2592000)、is_exist |
| 失败 | 账号不存在 / 密码错误 → `code:0` |

### 2. POST /api/user/getUserInfo — 当前用户信息
| 项 | 值 |
|---|---|
| 入参 | `{}`（需 token 头） |
| 成功 | `data.userinfo` 同上 |
| 失败 | token 无效 → `code:0, msg:"请先登录"` |

### 3. POST /api/index/getConfig — 全局配置
| 项 | 值 |
|---|---|
| 入参 | `{ "key": "appName,appLogo,…" }` |
| 成功 | `data`: appName、appLogo、appBigLogo、app_version、h5_domain、h5_invite_url、isAgreement、pay_time_limit、default_pay_type、service_mobile、service_email、aboutus 等 |

### 4. POST /api/banner/show/getBanner — 首页轮播图
| 项 | 值 |
|---|---|
| 入参 | `{ "type": 1 }` |
| 成功 | `data`: 分页结构，`data[]`：`{id, image, url, url_type, is_show}` |

### 5. POST /api/index/afficheList — 公告列表
| 项 | 值 |
|---|---|
| 入参 | `{}` |
| 成功 | `data[]`: `{id, image, title, createtime, type, url, affiche_type}` |

### 6. POST /addons/diypage/index — DIY 装修配置
| 项 | 值 |
|---|---|
| 入参 | `{}` |
| 成功 | `data[]`，`type:"menu"` 项的 `content` 为 JSON 字符串（金刚区 list：`{image, path, name, path_type}`） |

### 7. POST /api/box/blind_box/list — 发售日历（首页商品列表）
| 项 | 值 |
|---|---|
| 入参 | `{ "page": 1 }` |
| 成功 | `data[]`: `{id, name, listimg, price, total_num, release_time_date_text, batch_id, soldout, sale_status_text, batch:{start_time,end_time,total_num,has_num,purchase_quantity}, publisher:{name}}` |

### 8. POST /api/synthesis/themeinfo — 合成主题（首页「精彩活动」+ 合成中心/合成主页）
| 项 | 值 |
|---|---|
| 入参 | `{ "thm": "1" }` |
| 成功 | `data.play[]`: `{id, title, image, start_time(ms), end_time(ms), real_start_time, real_end_time, classify, type}` |
| 说明 | **需要登录态**：未登录返回 401「请登录后操作」。原站登录态通过请求头 `token: <user/login 返回的 token>` 携带（原站实测）。页面 2026-11-28 实测返回《游龙》两场活动（id 6/7，12:00-13:00 倒计时中） |

### 9. POST /api/box/collection/ProductDetail — 商品详情
| 项 | 值 |
|---|---|
| 入参 | `{ "ids": "54", "batch_id": "4" }` |
| 成功 | `data`: `{id, name, main_image, introduce_image, total_num, price, purchasing_num(限购100), release_time_date_text, soldout, hasStock, publisher:{name, company_logo}, series:{id,name,pattern}, batch:{id,start_time,end_time,purchase_quantity,total_num,has_num}}` |
| 说明 | 原站实测路径 `/api/box/collection/ProductDetail/ids/54?batch_id=4`，Mock 统一为 POST body 传参 |

### 10. POST /api/order/pay/CreateOrder — 创建订单
| 项 | 值 |
|---|---|
| 入参 | `{ goods_id, batch_id, num, pay_type: 4 }`（需 token） |
| 成功 | `data`: `{ order_sn: "2026112723492957481009512365", order_id: "175866", time: "300" }` |
| 说明 | `time=300` 为支付倒计时秒数；原站真实环境会返回汇付 `pay_url` 收银台链接 |

### 11. POST /api/order/order/orderList — 订单列表
| 项 | 值 |
|---|---|
| 入参 | `{}`（需 token） |
| 成功 | `data.data[]`: `{id, order_sn, order_status(1待付/2完成/4取消), goods_name, goods_cover_image, price, num, total_price, createtime, pay_expire}` |

### 12. POST /api/order/order/orderDetail — 订单详情
| 项 | 值 |
|---|---|
| 入参 | `{ "ids": 175866 }` |
| 成功 | `data`: 订单全字段 + `product`（商品快照）+ `collection_code` |
| 说明 | 原站实测还返回 `pay_way:"huifu"`、`api_create_data`（汇付支付网关数据） |

### 13. POST /api/order/order/cancel — 取消订单（Mock）
| 项 | 值 |
|---|---|
| 入参 | `{ "ids": 175866 }` |
| 成功 | 置 `order_status=4`，返回 `code:1` |
| 说明 | 原站为超时自动取消 + 手动取消；取消 3 次触发阶梯禁购（原站说明文案） |

### 14. POST /api/market/market/getMarketList — 市场列表（市场页，原站实测）
| 项 | 值 |
|---|---|
| 入参 | `{ goods_type: "2", page: 1, …筛选/排序参数 }` |
| 成功 | `data[]`: `{id, name, series_id, listimg, total_num(发行), flux(流通), deal_num(成交量), min_price(地板价), is_like, is_out, market_value, market_fluctuate, reprice_limit, goods_type}` |
| 展示规则 | `is_out=1`（无挂单）时地板价列显示 `--`；`is_out=0` 显示 `¥min_price` |
| 实测数据 | 凤凰/小小神龙/金龙现世/飞龙在天/一飞冲天/龙之泪 共 6 条（series_id=11 龙腾马跃） |

### 15. POST /api/index/getSeries — 系列分类（市场页 Tab，原站实测）
| 项 | 值 |
|---|---|
| 入参 | `{ type: 10 }` |
| 成功 | `data[]`: `{series_name, series_id, is_def, flag, pattern, resale_*_time}` |
| 实测数据 | 我的关注(-2) / 推荐(-1) / 全部(0) / 龙腾马跃(11) / 古典神话(2)；市场页顶部 Tab 显示推荐/龙腾马跃/古典神话 3 项 |

### 16. POST /api/user_collection/user_collection/antMycollection — 我的藏品（资产页，原站实测）
| 项 | 值 |
|---|---|
| 入参 | `{keywords, can_compound, page, …}`（页面同时依赖 localStorage `token` 判定登录态，未登录不发列表请求） |
| 成功 | `data`: `{total, per_page, current_page, last_page, data[], current_count, current_consignment}` |
| 行结构 | `{collection_id, num, sell_num, utime, lock_num, is_collection, can_compound, collection: {id, name, main_image, listimg, collection_level, total_num_show, total_num, is_img_diff, unfreeze_collection_id, freeze_time}}` |
| 实测数据 | 2026功夫猫(持有2, 50000份) / 悟空(持有2, 30000份) / 瑞雪(持有1, 25000份)；current_count=5 |
| 备注 | 悟空/瑞雪的 main_image 在原站 CDN 已 404（NoSuchKey），原站显示空白缩略图；复刻行为一致（加载失败置空）。参考价列固定显示「¥ --」（无行情数据） |

### 17. POST /api/user/getUserInfo — 个人信息（我的页，原站实测）
| 项 | 值 |
|---|---|
| 入参 | `{}`（需登录态） |
| 成功 | `data`: `{id, username, nickname, mobile, avatar, level, gender, money, agent_money, score, successions, logintime, …}` |
| 实测数据 | id=50051，nickname=SLVgfE3J，mobile=17587881293，avatar=/defautAvatar.png，money=0.00 |
| 备注 | 页面还依赖 localStorage `token` 判定登录态；头像原站显示 `/static/logo/logo.png`（红神龙 logo）；钱包地址为脱敏展示（0x29c9****f7447） |

> **登录态实测结论**：需登录的接口在请求头携带 `token` 字段即可（token 由 `/api/user/login` 入参 `{account, password}` 获得，无需 Cookie）。


### 18. POST /api/market/market/marketGoodsDetail — 市场藏品详情（藏品市场详情页，原站实测）
| 项 | 值 |
|---|---|
| 入参 | `{id, type: "2"}`（id=藏品 goods id，来自市场列表行 query；type=goodsType） |
| 成功 | `data`: `{id, name, total_num, flux, reprice_limit, soldout, is_like, sell(挂单数), buy(求购数), max_price, batch_pay(是否支持批量), batch_pay_num(单笔上限), is_img_diff, release_time, listimg, main_image, series: {id, name, pattern, resale_status, …}}` |
| 实测数据 | id=50 小小神龙（total 50000/flux 32568/reprice 128.00/batch_pay 1/batch_pay_num 3）；id=47~49,51 一飞冲天/飞龙在天/金龙现世/凤凰 |
| 异常 | id 不存在（如龙之泪 id=46 已下架）时 `data` 为空数组 `[]`，页面显示「该藏品不存在」toast + 已退市空态章 |

### 19. POST /api/market/market/getMarketGoodsListByGoodsId — 寄售挂单列表（详情页「寄售」Tab，原站实测）
| 项 | 值 |
|---|---|
| 入参 | `{page: 1, sort: "price", type: 2, id, order: "asc"}` |
| 成功 | `data`: `{list[], count, ltnum}`；行结构 `{id, collection_code(藏品编号), price, total_num, series_id, is_img_diff, status, income_type: ["huifu"], createtime, img, name}` |
| 徽标规则 | `status !== 1` 时该行显示黄色「锁定中」徽标（9px，#FBC82B 底，含 icon_lock.png）；实测快照中 24 条挂单（编号 24896/41788/44865/48175/48706/49207/2145/3452/9050/9813…，单价 ¥128） |
| 空态 | 无挂单时 `list: []`，页面显示已退市空态章（/static/empty/market-empty.png，140×140） |
| 行为 | 原站挂单被买空后列表实时变为空（实测期间发生）；底部按钮随之从「批量下单+快捷下单」变为仅「快捷下单」 |

### 20. POST /api/market/trade/tradingInformation — 成交记录+今日汇总（详情页「成交」Tab，原站实测）
| 项 | 值 |
|---|---|
| 入参 | `{goods_id, status: 1, page: 1}` |
| 成功 | `data`: `{list[], transaction_record_number(累计成交笔数), current_buying, current_consignment, floor_price, today_amount, today_volume, today_highest_price, today_lowest_price}` |
| 行结构 | `{price, goods_id, goods_name, goods_cover_image, time("N分钟前"), user_collection_id, time_raw, collection_code, total_num, pay_text}` |
| 实测数据 | 小小神龙：累计 4292 笔、今日成交量 1977 笔、今日成交额 228948 元、地板价 128；凤凰/金龙现世/飞龙在天/一飞冲天均有成交记录（无挂单） |
| 展示 | 汇总区左「128.00CNY + 当前地板价」右「今日成交量 N笔 / 今日成交额 N元」；成交行「#编号/总量 + N分钟前」与「￥价格」 |

### 21. POST /api/market/trade/begBuyList — 求购列表（详情页「求购」Tab，原站实测）
| 项 | 值 |
|---|---|
| 入参 | `{page: 1, sort: "desc", type: 2, id, order: "asc"}` |
| 成功 | `data`: `{current_page, data[], last_page, per_page, total}` |
| 实测 | 当前全部藏品求购均为空 → 页面显示纸箱放大镜空态图（/static/empty/search-empty.png，140×140），底部按钮显示「求购」 |

### 22. POST /api/market/trade/PrepaymentListMain — 委托列表（详情页「委托」Tab，原站实测）
| 项 | 值 |
|---|---|
| 入参 | `{page: 1, sort: "desc", type: 2, id, order: "asc"}` |
| 成功 | `data`: `{total, per_page, current_page, last_page, data[]}` |
| 实测 | 当前全部为空 → 同求购空态，底部按钮显示「委托」 |

### 23. POST /api/index/afficheList — 相关公告（详情页「相关公告」Tab，原站实测）
| 项 | 值 |
|---|---|
| 入参 | `{page: 1, search: "藏品名"}`（与首页公告同接口，search 为空时返回全站公告） |
| 成功 | `data`: `{total, per_page, current_page, last_page, data[]}`；行结构 `{id, image, title, createtime, type, url, affiche_type(限价公告/活动公告/寄售公告)}` |
| 实测数据 | 小小神龙 9 条（53 限价 2026-11-28 13:31:08…）；凤凰 6 条；金龙现世 8 条；飞龙在天 9 条；一飞冲天 8 条 |
| 展示 | 行：标题（15px，最多两行）+ 左类型（12px #999）右时间（YYYY-MM-DD HH:mm:ss，#adadb6）；列表尾「已经到底了~」 |

### 24. POST /api/order/pay/fastOrderNew — 快捷下单/批量购买提交（原站存在，未触发实测）
| 项 | 值 |
|---|---|
| 来源 | 快捷下单页（/pages/market/fastOrder）「确认」与批量购买页（/pages/market/batchPay）「立即购买」；原站先走 checkCaptcha 顶象验证码再提交，会真实下单付款，**未在原站触发** |
| 入参 | 复刻 Mock：`{goods_id, goods_type, num?, price?}`（原站真实入参未实测，仅按页面字段推断记录） |
| Mock 行为 | 固定返回 `{code: 1, msg: "下单成功", data: true}`，页面 toast 后返回 |
| 关联页面 | batchPay 页数据不来自接口：原站 goBatch 先 `setStorageSync('marketProduct', product)` 再导航，页面从 storage 读取（复刻用 localStorage 同名键） |


### 25. POST /api/market/market/MarketDetail/ids/{id} — 寄售单详情（寄售单详情页，路径参数）
| 项 | 值 |
|---|---|
| 入参 | 路径参数 `{id}`（寄售挂单行 id，来自市场详情寄售列表行；原站为 RESTful 路径 POST） |
| 实测（已售出态） | id=68761（小小神龙挂单，实测期间被买空）返回 `{code:0, msg:"已售出", data:null}`，页面 toast 后 1.5s 返回上一页 |
| 正常态结构 | `{code:1, data: {id, img, name, price, goods_type, income_type, status, rush_status, normal_check, real_hash, redirect_url, series_name, product:{…goods 详情结构}, user:{nickname}, user_collection:{collection_code, rz_code, user_hash, user_hash_text}}}` |
| ⚠️ 正常态未实测 | 实测窗口内原站全部寄售单为空/已售出（轮询 9 分钟无新挂单）；正常态字段取自编译产物 pages-market-detail.672da34f.js 的引用还原，product 部分为小小神龙实测快照，user/user_collection 按字段结构构造 |
| 页面 | /pages/market/detail（导航标题「寄售详情」）：黑底展厅（与商品详情同款相框+swing）+ 上链信息黑卡（所属专辑/合约地址/认证标识）+ 创作者/拥有者卡 + 藏品须知 + 版权图 + 底部状态按钮 |
| 底部按钮 | `status==1` → ￥price + 黄色「立即购买」（480rpx，#fbc82b 白字）；`status==2` → 灰禁用「已出售」；`status==3` → 「已下架」；`status==4 && rush_status!=1` → 灰「抢购中」；`status==4 && rush_status==1` → 黄「抢购中」 |
| 下单弹窗 | 点击立即购买 → 底部弹窗「数字藏品订单信息 / 付款后将按平台到款顺序排队发放」+ 产品卡（54×54 图+名称+虚线+价格）+ 付款方式（income_type 映射钱包，huifu→钱包F）+「立即支付 ￥xx」（未选付款方式时灰禁用） |

### 26. POST /api/order/pay/CreateMarketOrder — 寄售下单 / CreateMarketOrderRush — 抢购下单（原站存在，未触发实测）
| 项 | 值 |
|---|---|
| 来源 | 寄售单详情页下单弹窗「立即支付」（原站先走 checkCaptcha 顶象验证码再提交，会真实下单付款） |
| 入参（编译产物） | `{market_goods_id, pay_type, pay_way}`；抢购单（orderBaseInfo.type==2）走 `/api/order/pay/CreateMarketOrderRush` |
| 响应 | `{code:1, data: {order_id, order_sn}}` → 进入支付流程（pay class，微信/支付宝） |
| Mock 行为 | 按项目已有 CreateOrder 响应结构返回并落 mockDB.orders（order_type=2、market_goods_id、collection_code），页面 toast「下单成功」后跳订单列表（原站为进入支付流程） |

> **行点击行为**（编译产物 pages-market-marketGoodsList.95596577.js）：
> - 寄售行点击 `toDetails(row)` → `$u.route("/pages/market/detail", {id: row.id})`
> - 求购行点击 `toSell(row)`：`product.is_has` 为假 → toast「当前未持有该藏品」（实测快照 is_has=0）；为真 → `/pages/market/sellBegBuy?buy_id=&collection_id=&pay_way=&number=1`（页面待实现）
> - 委托行点击：编译产物无跳转逻辑

> **详情页静态资源**（均下载自原站并落盘 src/assets/images/）：已退市章 market-empty.png、求购/委托空态 empty_search.png（原站 /static/empty/search-empty.png）、锁定中徽标 icon_lock.png、返回箭头 back_white/back_black（原站 /static/cw/back_back_white.png、back_btn.png）。

---

## 第一批：市场链路补全（7 页，2026-11-28 实测）

### 27. POST /api/market/market/getMarketList — 搜索页数字藏品列表（复用市场主页接口）
| 项 | 值 |
|---|---|
| 入参（实测） | `{goods_type: 2, keywords: null}`（搜索页 onLoad 调用） |
| 实测返回 | `data: [{id, name, listimg, total_num, min_price, reprice_limit, min_price, deal_num, flux, …}]` 共 10 条：牛气冲天/宝珠/朱雀/游龙/凤凰/小小神龙/金龙现世/飞龙在天/一飞冲天/龙之泪 |
| 页面 | /pages/market/search，顶部「数字藏品 / 盲盒」两 Tab，两列网格：封面 + 名称 + 发行 N + ¥价格；输入关键字实时过滤（前端过滤，无独立搜索接口） |
| Mock | SEARCH_GOODS（marketChainData.js），图片来自原站 uploads 实测下载 |

### 28. POST /api/index/getSeries?type=10/20 + customSeriesList — 分类管理页
| 项 | 值 |
|---|---|
| type=10 实测 | `data: [{series_name, series_id}]`：我的关注(-2)/推荐(-1)/全部(0)/龙腾马跃(11)/国风涌流(12)/古典神话(2) |
| type=20 实测 | `data: []` |
| customSeriesList 实测 | `data: {custom_series: [], platform_series: []}` |
| 页面 | /pages/market/categoryManager，标题「分类」+ 右上角「确认」；「我的分类」标签：我的关注/推荐/全部；「其他分类」下方为空（原站实测，不臆造标签）；点击标签切换选中态 |
| 静态资源 | 返回箭头 back_btn.png（原站 /static/cw/） |

### 29. POST /api/market/trade/tradingInformation（status=4）— 赠送记录
| 项 | 值 |
|---|---|
| 入参（实测） | `{status: 4, page: 1}`（区别于市场详情页的 status=1 成交记录） |
| 实测返回 | `data: {list: [{collection_code, total_num, user_collection_id, time, price:null}]}` 共 11 条，编号 #8279/9000 等，时间均为「昨天」，price 为 null |
| 页面 | /pages/market/giftRecord，灰底圆角卡片，每行：#编号/总量（加粗）+ 右侧 ￥ + 下方时间 |
| Mock | GIFT_RECORDS（marketChainData.js），status=4 时复用 tradingInformation handler 分支返回 |

### 30. POST /api/market/trade/getSellCollectionInfo — 确认出售页（编译产物还原，未实测）
| 项 | 值 |
|---|---|
| 来源 | 市场详情页求购行点击 toSell(row) → `/pages/market/sellBegBuy?buy_id=&collection_id=&pay_way=&number=1`；当前账号无有效求购单，直接访问被重定向首页，**UI 未实测** |
| 实测返回 | `{code:0, msg:"藏品不存在", data:null}`（原站当前态） |
| 正常态结构（编译产物） | `data: {selected:[{user_collection_id, listimg, name, price, collection_code}], user_collection_list:[…], total_price, platform_service_rate, platform_service_price, income}` |
| 页面 | /pages/market/detail → 标题「以求购价出售」；藏品选择列表（83×83 图 + 名称 + 出售价 + 编号 + 拥有数量 + 勾选）+ 预计收入卡（总售价/综合服务费/预计收入）+ 出售说明 3 条 + 底部「确认出售」（深色胶囊）+ 操作密码弹窗 |
| Mock | 当前返回 fail「藏品不存在」（与原站当前态一致）；页面按编译产物字段给出演示数据仅供交互演示，已在页面与文档标注 |

### 31. POST /api/market/submitBegBuy（发起求购）/ submitEntrust（发起委托）— 表单页（无独立接口实测）
| 项 | 值 |
|---|---|
| 实测接口 | 两页 onLoad 均调用 `collectionDetail`（传空参返回「藏品ID不能为空」）；submitEntrust 额外调用 `Prepayment/collectionDetail` |
| 发起求购页 | /pages/market/submitBegBuy，标题「发起求购」：求购价格（￥输入框）+ 求购数量（步进器 −1+）+ 支付方式（A 汇付，勾选）+ 求购说明 4 条 + 底部「合计 ￥-- / 预付」 |
| 发起委托页 | /pages/market/submitEntrust，标题「委托购买」：最高委托价/委托价格 + 委托数量 + 支付方式 + 预计收入（总售价/综合服务费 0%/藏品服务费 0.00%）+ 委托说明 + 底部「合计 ￥-- / 预付」 |
| Mock | 两页表单为纯前端交互（预付按钮按价格>0 启用），无落库下单（原站会真实付款，未触发）；复用 collectionDetail 实测空返回 |

### 32. GM 工会页 tradeUnion — 静态权益展示（无业务接口）
| 项 | 值 |
|---|---|
| 页面 | /pages/market/tradeUnion，深棕主题；顶部背景图 + 金色锁圈 + 「您的公会未解锁」+ 「赶快购买公会藏品解锁您的公会吧~」；Tab「个人权益 / 我的工会 / 申请入会」；权益卡：手续费减免（金色钱包图标，返利说明）+ 公会成员人数（金币人像图标，最多邀请30人） |
| 静态资源 | d-bg.png 背景（原站 /static/icon/gh/）、lock.png、d-msg.png（金币人像）、钱包图标（编译产物内联 base64 提取） |
| 数据 | 当前账号未解锁，纯静态展示，无接口 |

## 第二批：我的·信息与设置（8 页，2026-11-28 实测）

> 本批 8 页均为展示/设置类页面，数据来自已记录的 `POST /api/user/getUserInfo`（返回 userinfo：nickname/mobile/walletaddr 等），无新增接口。列表如下，均通过原站登录态实测截图核对。

| 页面 | 路由 | 实测结构 | 数据/接口 |
|---|---|---|---|
| 个人信息 | `/pages/my/info` | 头像/昵称/手机号(175****1293)/钱包地址(0x29c9****f7447)；行右箭头 + 复制图标 | getUserInfo |
| 安全中心 | `/pages/my/safe` | 修改操作密码/修改登录密码(箭头)、匿名寄售(开关)、持仓信息口令(红字提示+复制)、Conflux 地址(复制)、生成身份识别码(生成) | 静态 + 开关 |
| 设置 | `/pages/my/setting` | 分组「用户」(主题设置跟随系统/清除缓存/隐私设置)、「关于」(版本更新1.0.0/隐私政策/关于我们)、「系统」(注销账号/退出登录) | 静态 + 跳转 |
| 关于我们 | `/pages/my/about` | 红色神龙 logo 160×160、关于我们文案、《用户服务协议》《隐私政策》链接 | 静态 |
| 客服 | `/pages/my/service` | 「欢迎加入彪子文创官方群!」+ 红字「以下是的彪子文创官方客服」 | 静态 |
| 隐私设置 | `/pages/my/privacy` | 卡片「对外隐藏所有数字藏品」+ 开关（实测开启态，黑色） | 开关 |
| 注销账号申请 | `/pages/my/cancellation` | 大标题、居中警示「您正在注销账号/请谨慎操作」、白卡条款4条、底部蓝色胶囊「确认注销」 | 静态提交 |
| 空态 | `/pages/my/empty` | 空盒图(search-empty.png 480×480)+「目前没有任何数据」 | 静态 |

| 静态资源 | 来源（原站下载落盘） |
|---|---|
| logo.png（1080×1080 红色神龙） | `/static/logo/logo.png`（info 头像 + about 页共用） |
| arrow_right_black.png（11×18） | `/static/icon/arrow-right-black.png`（info/safe 行箭头） |
| copy.svg（12×12） | `/static/mine/copy.svg`（钱包地址复制） |
| search-empty.png（480×480） | `/static/empty/search-empty.png`（empty 空态，第一批已落盘 home/） |
| set/icon_*_light.png（8 个） | `/static/set/icon_theme/clear_cache/privacy/version_info/about_us/delete_account/logout_light.png` + arrow_right.png |

## 第三批：我的·地址与操作码（8 页，2026-11-28 实测）

> 本批 8 页为表单/空态/设置类，新捕获 1 个原站接口 `POST /api/user/address_list`（收货地址列表）。表单提交（地址保存、验证码、操作密码）原站为演示流程，本地按交互还原，未新增落库接口。均通过原站登录态实测截图核对。

| 页面 | 路由 | 实测结构 | 数据/接口 |
|---|---|---|---|
| 收货地址 | `/pages/my/address/list` | 空态：addr-empty.png(430×330) +「去添加收货地址」黄按钮；底部胶囊「新建收货地址」 | `POST /api/user/address_list`（实测空列表 `{code:1,data:[]}`） |
| 编辑地址 | `/pages/my/address/edit` | 收货人/手机号码/所在地区(请选择市区+箭头)/详细地址/设置默认(开关)；底部黄色方块「保存」 | 静态表单 |
| 流转记录 | `/pages/my/flowDoc` | 空态：search-empty.png +「目前没有任何数据」 | `POST /api/user_collection/user_collection/getRecord`（实测空） |
| 加入社群 | `/pages/my/join` | 仅标题；主体是 `appConfig.service_image` 社群图，`getConfig` 下发 `/uploads/20240921/6e9ea316ae78f677a7874deae68ce43b.jpg`（OSS img.tuojinchuan.top），原站实测 404，主体空白 | getConfig + 失效图片 |
| 存证查询 | `/pages/my/depositinquiry` | 「请输入区块链信息」+ textarea(可输入合约地址)；「查询结果」+ 占位框 | 静态 |
| 赋能中心 | `/pages/my/enablingcenter` | 仅标题，主体空白（编译产物 `pages-my-enablingcenter.70e087c6.js` 仅 789 字节无内容） | 静态 |
| 验证手机号 | `/pages/my/actionPwd/getCode?action=reset` | 手机号预填 17587881293（只读框）、验证码框 +「发送验证码」、底部胶囊「确认」 | getUserInfo + 验证码演示 |
| 设置操作密码 | `/pages/my/actionPwd/setPwd` | 彩色 login_logo.png(1536²)、标题+副标题、4 个表单行(6位密码/再次输入/实名手机号/验证码+获取验证码)、胶囊「确认」 | 静态表单 |

**新增接口：`POST /api/user/address_list`**
- 请求：无需额外参数（token 鉴权）
- 响应：`{code:1, msg:"获取成功", time:..., data:[]}`（当前账号实测空地址列表）

| 静态资源 | 来源（原站下载落盘） |
|---|---|
| addr-empty.png（430×330） | `/static/empty/addr-empty.png`（地址列表空态） |
| login_logo.png（1536×1536 彩色神龙） | `/static/login/login_logo.png`（设置操作密码页顶部） |
| search-empty.png（480×480） | `/static/empty/search-empty.png`（流转记录空态，复用 home/） |

> `join` 页社群图按原站实测 404 失效处理：主体保持空白，代码注释与此处均标注，未臆造替代图片。

## 待实现（按页面开发节奏逐个补充，均为原站实测入参结构）

| 页面 | 接口 | 入参要点 |
| 订单支付 | 支付密码验证 / 汇付收银台（待实测） | CreateOrder 后的支付环节 |
| 注册 | POST /api/user/register（待实测入参） | 手机号+验证码+密码+邀请码 |
| 验证码登录 | 顶象验证码 + 短信接口（待实测） | captchaLogin 页面 |

> 每完成一个页面，将其用到的接口补充到本表，并同步实现 Mock 与数据库字段。

---

## 第4批（订单中心，8 页）接口记录

> 侦查时间：2026-11-29；账号实测：求购/委托/寄售订单列表均为空，详情页无有效 id。

| 接口 | Method | 实测响应 | 说明 |
|---|---|---|---|
| `/api/market/trade/begBuyOrderList` | POST | `{code:1, msg:"订单信息", data:{total:0, data:[]}}` | 我的求购列表，当前空 |
| `/api/market/Prepayment/myOrderlist` | POST | `{code:1, msg:"订单信息", data:{total:0, data:[]}}` | 我的委托列表，当前空 |
| `/api/market/trade/begBuyOrderInfo` | POST | `{code:0, msg:"订单ID不能为空"}` | 求购详情，带无效id返回"订单不存在" |
| `/api/market/Prepayment/myOrderInfo` | POST | `{code:0, msg:"订单ID不能为空"}` | 委托详情，同上 |
| `/api/order/order/saleMarketOrderDetail` | POST | `{code:0, msg:"订单不存在"}` | 市场订单详情，无有效id跳首页 |
| `/api/order/order/giveOrderDetail/ids/:id` | POST | `{code:0, msg:"找不到该订单或已被删除"}` | 转赠详情，同上 |

**复刻策略**：4 个内容页（确认订单/合成详情/我的求购/我的委托）按原站实测 DOM 坐标 1:1 还原；4 个详情页因账号无对应订单，按原站当前可见状态（标题+浅灰底空态、带id时 toast 提示订单不存在）忠实还原，未臆造订单数据。所有接口已在 `src/mock/index.js` 按实测结构注册。

---

## 第5批（资产延伸，8 页）接口记录

> 侦查时间：2026-11-29；图片全部从原站 `img.tuojinchuan.top` / `h5.tuojinchuan.top` 下载本地化。

| 接口 | Method | 实测响应 | 说明 |
|---|---|---|---|
| `/api/user_collection/user_collection/antMycollection` | POST | `{code:1, data:{total:3, data:[...]}}` | 我的藏品，3件（功夫猫×2/悟空×2/瑞雪×1） |
| `/api/user_collection/user_collection/detail/ids/:id` | POST | `{code:0, msg:"收藏不存在或者已经被删除了"}` | 藏品详情，无有效id报错 |
| `/addons/signin/api.index/index` | POST | `{code:1, data:{signinscore, ranklist}}` | 签到首页，当前未签到 |
| `/addons/signin/api.index/monthSign` | POST | `{code:1, data:[]}` | 当月签到记录，空 |
| `/api/market/market/marketrebang` | POST | `{code:1, data:[12条]}` | 热榜排行，12件藏品 |
| `/api/user/commison_rank` | POST | `{code:404, msg:"An error occurred"}` | 返佣排行，页面空态 |

**静态资源**（原站下载落盘）：
- `collection/gongfu_cat.jpg`（964×969，2026功夫猫）— `img.tuojinchuan.top`
- `rank/` 12张藏品图（宝珠/龙之泪/NVDA芯片等）— `img.tuojinchuan.top`
- `rank/rank_icon_1~3.png`（皇冠）、`rank_medal_1~3.png`（奖牌）、`rank_unlike.png`（点赞）— `h5.tuojinchuan.top`
- `logo/login_icon.png`（彩色神龙）、`logo/logo.png`（神龙logo）— 藏品详情页

**注意**：悟空/瑞雪的原站CDN图已失效（NoSuchKey），原站显示灰占位，复刻按原站状态保留占位，未臆造替代图。

---

## 第6批（盲盒与合成玩法，8 页）接口记录

> 侦查时间：2026-11-29；主题黄实测 rgb(251,199,43)=#fbc72b，主要按钮圆角10px、胶囊次按钮26px。

| 接口 | Method | 实测响应 | 说明 |
|---|---|---|---|
| `/api/box/blind_box/openlog` | POST | `{code:1, msg:"开盲盒记录", data:{total:0, data:[]}}` | 开盒记录，当前空 |
| `/api/synthesis/recordList` | POST | `{code:1, data:{total:0, data:[]}}` | 合成活动记录，当前空 |
| `/api/synthesis/recordInfo` | POST | `{code:0, msg:"记录不存在"}` | 合成结果详情，无有效id |
| `/api/synthesis/playInfo` | POST | `{code:0, msg:"玩法不存在"}` | 合成玩法详情，无有效id |
| `/api/user_collection/user_collection/detail/ids/undefined` | POST | `{code:0, msg:"收藏不存在或者已经被删除了"}` | 盲盒详情（藏品故事），无有效id |

**静态资源**（原站下载落盘）：`compound/result-box.png`（427×428，合成成功3D勾图）、`blindbox/logo_icon.png`（藏品故事图标）、`logo/login_icon.png`（藏品须知图标）。

**复刻策略**：8页按原站实测 DOM 坐标 1:1 还原。关键实测：我的盲盒「一键开启」260×45 圆角10px、底部双按钮 x=20/204 166×47；盲盒结果提示 y=57 10px；合成结果 3D图 x=60 y=136 270×268、彪子文创 y=408；合成材料紫灰渐变方块 x=88 y=58 214×214、黑面板 y=385；开盒记录背景 rgb(244,246,250)、活动记录背景纯白。详情页按原站无数据空态还原，未臆造。

---

## 第7批（账号入口与公告，8 页）接口记录

> 侦查时间：2026-11-29；登录蓝按钮实测 rgb(42,81,239)=#2a51ef，注册黄按钮 #ffc833 圆角24px。

| 接口 | Method | 实测响应 | 说明 |
|---|---|---|---|
| `/api/index/affichetypelist` | POST | `{code:1, data:[活动/上新/寄售/运营/限价公告]}` | 公告分类，5类 |
| `/api/index/afficheList` | POST | `{code:1, data:{total:66, data:[15条]}}` | 官方公告列表，本批用原站实测15条真实数据落组件 |

**静态资源**：复用 `logo/logo.png`（红底神龙，启动页/登录页/下载页）、`logo/login_icon.png`（彩色渐变，注册/忘记密码）。

**复刻策略**：8页按原站实测 DOM 坐标 1:1 还原。关键实测：启动页logo 120×120 x=135 y=206；登录页输入框 y=298、蓝按钮 y=378 圆角25；验证码页6格 y=365、登录按钮 y=474；注册页标题 y=203、四字段行距62、注册按钮 y=571；公告页列表标题 y=156 行距77、NEW标签黄 #fec829。登录相关页为静态表单交互（未接真实短信接口），公告列表为原站抓包真实数据。

**注**：`/pages/login/verification` 原站反复自重定向且页面空白，按"不臆造"未纳入复刻。

## 第8批（藏品流转与邀请链路，8 页）接口记录

> 侦查时间：2026-11-29；本批多为展示/空态类页面，接口响应取自原站实测抓包。

| 接口 | Method | 实测响应 | 说明 |
|---|---|---|---|
| `/api/user/aboutGift` | POST | `{code:1, msg:"转赠记录", data:{total:0, data:[]}}` | 转赠记录，当前账号为空 |
| `/api/order/order/myConsignment` | POST | `{code:1, msg:"寄售列表", data:{total:0, data:[]}}` | 我的寄售，当前为空 |
| `/api/user/ranking` | POST | `{code:1, data:{total_num:0, my_list:[]}}` | 邀请排行，total_num=0 |
| `/api/user/bei_yao_list` | POST | `{code:404, msg:"An error occurred"}` | 被邀请人清单，原站实测 404 → 空态 |
| `/api/user_collection/user_collection/detail/ids/undefined` | POST | `{code:0, msg:"收藏不存在或者已经被删除了"}` | 转赠页无藏品id → toast 提示 |

**静态资源**（均从原站下载本地化）：`invite/invite_top_bg.png`（2048×1216，含"邀请好友"标题/副标题/神龙logo）、`invite/qrcode.png`（原站二维码接口 addons/qrcode/index/build?text=K7WRSED，330×330）、`consign/search_empty.png`（空态箱 480×480）、`consign/back_btn.png`、`consign/search3.png`、`regift/rjs.png`。

**复刻策略**：8页按原站实测 DOM 坐标还原。关键实测：转赠页顶部留言框 x=12 y=58 圆角胶囊、温馨提示标题 y=194 15px、三条说明 12px、确认转赠按钮橙色 #e8a20a；转赠记录卡片 x=12 浅灰底、待接收绿勾、空态图 x=125 y=276 140×140；邀请页邀请码 K7WRSED、复制按钮 #b8a9f5、二维码 208×208 x=91 y=367、底部保存/复制链接按钮 y=814、邀请记录表头编号/用户手机/邀请结果；邀请记录页数字 0 41px y=94；被邀请人清单 5列表头 y=60 h=48 8px灰字、空态图 x=125 y=212。

**注**：`/pages/consignments/consignments` 原站渲染为完全空白页（无任何 DOM 内容），按"不臆造"原则还原为纯空白页。

## 第9批（抽奖活动与助力分享链路，8 页）接口记录

> 侦查时间：2026-11-29；本批多为展示/空态类页面，接口响应取自原站实测抓包。

| 接口 | Method | 实测响应 | 说明 |
|---|---|---|---|
| `/api/lottery/statistics` | POST | `{code:1, msg:"successfully !!!", data:[]}` | 抽奖统计，空 |
| `/api/lottery/info` | POST | `{code:0, msg:"暂无抽奖活动", data:null}` | 无抽奖活动→跳首页 |
| `/api/draw/drawLog` | POST | `{code:1, msg:"获取成功", data:[]}` | 中签记录，空 |
| `/api/draw/drawRecord` | POST | `{code:1, msg:"获取成功", data:[]}` | 抽奖记录，空 |
| `/api/draw/get` | POST | `{code:0, msg:"活动不存在", data:null}` | 活动详情，无 id→空白 |

**静态资源**（均本地化）：`lottery/prize1~9.png`（placehold.jp 灰底占位图 300×300，含"奖品图N"文字）、`lottery/prize1_tall.png`（300×500 竖版）、`draw/search-empty.png`（空态箱 140×140）、`draw/back_btn.png`。

**复刻策略**：8页按原站实测 DOM 坐标还原。关键实测：
- **lottery1**（抽奖组件演示页）：绿色底 #259b25，三组转盘（标准使用/自定义UI0/自定义UI1），3×3 九宫格格子 99px，中央蓝渐变按钮 117×103（线性渐变 -61deg #2964e6→#4c93ff），"点击抽奖"21px + "剩余次数：3"15px；奖品名 #a08866 12px；自定义UI0 有灰条"点击抽奖，当前可抽奖次数3" 253×46。
- **communityShare**（社区分享助力）：深褐横条 #302920 圆角20px（x=16 y=60 w=358 h=56，助力0次+分享图片）、上传框 80×80、三列表头、空态图标"暂无分享记录"、"分享社群规则"深褐按钮、底部黄按钮 #fbc72b。
- **shareCommunityGroup**（分享社群）：同上但横条"已获得0积分"、无空态图、规则条是**深色字左对齐**、"提交"按钮为黑色 #141416 紧贴规则条下方（非底部黄按钮）。
- **invitationFriendAssist**（邀请助力）：黄色"邀请"按钮 y=70、深褐条 y=132、4列表头（日期/用户类型/为您助力用户/结果）、空态图标"数据为空"、"助力规则"深褐按钮。
- **drawLeaderboard**（参与人数）：深褐横条 x=0 y=60 w=390 h=56（参与人数 0 人）、底部黄按钮"邀请好友助力"。
- **lotteryRecord**（中奖记录）：黑色圆返回按钮 x=13 y=12、粉→绿渐变卡（中奖记录蓝字 #3a6fe0 + 暂无中奖记录灰字）。
- **activityRecord**（中签记录）：空态箱 x=125 y=284 140×140、"目前没有任何数据" x=143 y=427。
- **lotteryRule**（活动规则）：标题栏 + 空白浅灰圆角卡（内容为空，如实还原）。

**注**：`/pages/lottery/lottery` 因"暂无抽奖活动"跳回首页、`/pages/activity/draw` 活动不存在空白，均无独立内容，未纳入本批；以中签记录页 `activity/record` 替代凑齐 8 页。

### 第9批补充：抽奖组件页奖品图处理说明（2026-11-29）

> `lottery/lottery1` 页奖品图源图来自 `placehold.jp`（方图 300×300、竖图 300×500，文字"奖品图N"），已本地化到 `src/assets/images/lottery/prize*.png`。
> 原站页面通过 uni-image 懒加载 + 转盘容器半透明白色遮罩渲染，实际显示灰度约为源图的降对比效果（全图均值 156→170、背景 153→约170、文字 255→242）。
> 为使本地奖品图与原站显示一致，对源图统一应用像素变换 `out = src × 0.706 + 62`（保留 alpha），已写入全部 10 张奖品图。

### 第9批补充：抽奖组件页奖品图位置/尺寸修正（2026-11-29）

> 用户反馈本地奖品图溢出白卡、不规整。像素扫描原站截图确认：原站奖品格用 uni-image 容器，灰图**实际显示 99×85**（DOM 声明 img 高 100 但被容器裁切为 85），白卡内顶部留白约 7px，第一格竖图同样被裁切为 85px 高；白卡圆角约 10px；奖品名 y=138（灰图下方）。
> 修正：`.l1-cell img` 高度 100→85、顶部 margin 7px、object-fit:cover（竖图 object-position:center 55%）；白卡圆角 12→10px。本地三组转盘奖品图现与原站一致，无溢出。

## 第10批（公告详情·认证·K线·规则链路，8 页）接口记录

> 侦查时间：2026-11-29；本批页面多为静态展示/表单页，接口响应取自原站实测抓包。

| 接口 | Method | 实测响应 | 说明 |
|---|---|---|---|
| `/api/index/affichetypelist` | POST | `{code:1, data:[{id:1,name:"活动公告"},...5类]}` | 公告分类（复用第7批） |
| `/api/index/afficheList` | POST | `{code:1, data:{total:77,per_page:15,data:[...15条]}}` | 公告列表（复用第7批数据） |
| `/api/index/afficheDetail/ids/{id}` | POST | `{code:1, msg:"详情", data:{id,title,content:<富文本>}}` | 公告详情，id=54 实测正文 4386 字含 3 图 |
| `/api/discover/ant_news/info` | POST | `{code:1, msg:"successfully !!!", data:null}` | 新闻详情，无数据 |
| `/api/discover/rumor_wall/info` | POST | `{code:1, msg:"successfully !!!", data:null}` | 谣言墙详情，无数据 |
| `/api/user/ranking` | POST | `{code:1, data:{data:[],my:"",activityRule:""}}` | 市值排行（已注册） |
| `/api/user/masterlist` | POST | `{code:1, msg:"成功", data:[]}` | 大师榜，空 |
| `/api/user/masterinfo` | POST | `{code:1, msg:"成功", data:[]}` | 买入清单，空 |
| `/api/user/commision_info` | POST | `{code:404, msg:"An error occurred", data:null}` | 返佣，404 |

**静态资源**（均本地化）：`notice/detail_1.png`（活动公告头图 2048×1088）、`notice/detail_2.jpg`（藏品展示1 1344×1397）、`notice/detail_3.jpg`（藏品展示2 1088×2221）、`kline/banner.jpg`（彪子文创红底 banner 2048×1092，与首页 banner 同源）、`cert/icon_success.png`（实名认证成功图标 528×480）。

**复刻策略**：8页按原站实测 DOM 坐标还原。关键实测：
- **noticeDetails**（公告详情）：返回箭头 x=13 y=15 8×14；标题 y=62 18px 两行；时间 y=128 11px #757575；富文本正文 14px 行距1.75，3张插图宽度撑满 358px；文末固定风险提示长文。正文富文本内联为静态 JS 模块（图片本地化）。
- **noticeSearch**（搜索页）：返回箭头 + 搜索框 x=52 y=8 288×30 圆角15 灰底 + "搜索"按钮 x=352 15px；空结果态。
- **sendRumor**（谣言发表）：取消 x=16 y=12 14px、发表按钮 x=320 y=8 54×29 #fbc72b 圆角10；textarea x=16 y=46 358×84 灰底；上传块 x=16 y=148 106×106 灰底；匿名发表 y=289 + 开关。
- **certification**（实名认证）：logo x=123 y=68 145×145；安全保障 y=224 12px #9a9a9a；标题"您已实名认证" y=268 20px 600；白卡 x=12 y=317 366×120（姓名/证件/认证时间）；返回按钮 x=16 y=484 358×49 #f6f6f6 圆角8。实测为已认证状态。
- **certStatus**（认证结果）：标题栏 16px 700；失败标题 y=140 24px；提示 y=172 14px #7a7a7a；"重新认证"按钮 y=488 180×47 #fbc72b 圆角10。
- **klineBuy**（K线购买）：深黑底 #0d0d12；banner x=16 y=44 358×130 圆角11；名称"凤吹晚霞" y=191 18px 600 + "神龙" 灰 + -0.53% + 价格 112.34CNY 20px；tab 流通/相关公告/成交额 y=224。
- **klineInfo**（K线详情）：深底 #1a1a24；banner x=13 y=52 364×130；藏品名称 y=196 + 价格 y=223；6项统计（流通/5min/24h高/1h/24h低/今日 均30000）；tab 行情/相关公告/成交记录/换手榜/寄售 y=335；底部两按钮 y=794 149×39 圆角26（粉#e78dd2/金#eaab4b）+ sc3关注。
- **ruleDetail**（申购规则）：白底；三张白卡圆角12 阴影（申购规则/持有限制/随机奖池）；标题 17px 700 #2c3e50；正文 15px，强调色蓝#1a73e8/红#e53935/绿#4caf50。图标为原站正文自带的 emoji（📊🔢🏆⚠️🔒📌🎲💸🎁），按"一比一复刻"如实还原。

**注**：本批候选中共侦查 16 页，其中 newsDetails（新闻详情，data:null）、wallDetails（谣言墙详情，加载中→data:null）、masterRank（大师动态，data:[]）、userBuy（买入清单，data:[]）、marketCapRanking（市值排行，data:[]）、rebate（返佣，404）、product/box（找不到盲盒跳首页）、webview（外部链接空白）等 8 页内容为空白/空态/跳转，按"不臆造"原则未纳入本批，留待后续或按空态还原。

## 第11批（积分商城与活动空态链路，8 页）接口记录

> 侦查时间：2026-11-29；本批多为积分商城展示页与真实空态页，接口响应取自原站实测抓包。

| 接口 | Method | 实测响应 | 说明 |
|---|---|---|---|
| `/api/crystal_goods/list` | POST | `{code:1, msg:"successfully !!!", data:{total:0,...,data:[]}}` | 积分商城商品列表，空 |
| `/api/crystal_goods/crystalDetail` | POST | `{code:1, data:{total:0,...,data:[]}}` | 积分明细，空 |
| `/api/crystal_goods/exchangeRecord` | POST | `{code:1, data:{total:0,...,data:[]}}` | 兑换记录，空 |
| `/api/crystal_goods/info` | POST | `{code:0, msg:"商品不存在", data:null}` | 积分商品详情，无有效 id |
| `/api/Activity/category` | POST | `{code:1, msg:"分类列表", data:[]}` | 活动中心分类，空 |
| `/api/activity/index` | POST | `{code:1, msg:"请求成功", data:{total:0,...,data:[]}}` | 活动列表，空 |
| `/api/draw/get` | POST | `{code:0, msg:"活动不存在", data:null}` | 中签结果，活动不存在→停留加载中 |
| `/api/discover/ant_news/info` | POST | `{code:1, data:null}` | 新闻详情，空 |
| `/api/user/masterlist` | POST | `{code:1, msg:"成功", data:[]}` | 大师动态，空 |

**静态资源**（均从原站下载本地化）：`shop/lj_bg.png`（积分商城渐变紫水晶头图 1170×764）、`shop/lj_wode.png`（我的积分图标 64×68）、`shop/lj_huoqu.png`（兑换记录粉钻 122×122）、`shop/lj_xiangqing.png`（积分详情绿盾 123×123）、`shop/empty_box.png`（空态箱 480×480）。

**复刻策略**：8页按原站实测 DOM 坐标还原。关键实测：
- **shopShop**（积分商城）：头图 lj_bg 铺满 390×255；标题 y=15 17px 700 白；"我的积分" y=120 15px 白 + 图标 22×23；数字 y=139 41px 白；"积分规则"右侧竖排 13px 白；白卡 x=16 y=229 两入口（兑换记录/积分详情，图标 42×42 + 文字 14px）；空态箱 x=125 y=356 140×140，"暂无数据" y=499 13px #999。
- **shopDetailList**（积分明细）：三 tab 全部 x=72/积分获取 x=167/积分消耗 x=276 y=65 14px，选中黄下划线；空态箱 x=125 y=313，"暂无数据" y=456。
- **shopRecord**（兑换记录）：空态箱 x=125 y=268，"暂无数据" y=411。
- **activeSelected**（活动中心）：浅灰底 #f4f6fa；入口图标 x=57/245 y=85（圆圈感叹号），文字 x=93/281 y=83 15px 白色（font-color-white 在浅灰底上隐约可见）；空态箱 x=125 y=242，"目前没有任何数据" x=143 y=385。
- **shopExchange**（积分兑换）：原站完全空白页（无任何 DOM），如实还原。
- **drawResult**（中签结果）：背景 #f5f5f5；标题栏 16px 700；"加载中..." x=172 y=356 12px #c8c8c8（活动不存在时停留此态），如实还原。
- **newsDetails**（新闻详情）：仅标题栏"潮玩有话说" 17px 700，主体空白（data:null），如实还原。
- **masterRank**（大师动态）：深褐底 #302920，标题"大师动态"白色 17px 700，主体全空（data:[]），如实还原。

**注**：本批实测商城详情页（shop/detail/collection|goods|box）与盲盒详情页（product/box）无论用 id=50 还是真实 id=81（武财神-赵公明），接口均返回"商品不存在/找不到该盲盒"并跳回首页，属原站真实状态，无独立内容可还原，未纳入本批。剩余未做页多为 webview 外部链接、login/verification（自重定向空白）、rank/userBuy（空）、marketCapRanking（空）、rebate（404）、lottery/lottery（暂无活动跳首页）等空白/跳转页。

## 协议页（webview）接口/资源记录

| 资源 | 类型 | 说明 |
|---|---|---|
| `https://api.tuojinchuan.top/index/index/usageterms` | GET HTML | 用户协议正文（本地化到 public/agreement/usageterms.html） |
| `https://api.tuojinchuan.top/index/index/agreement` | GET HTML | 隐私保护协议正文（正文同上，本地化到 public/agreement/agreement.html） |

两 URL 均由登录页 webview 打开，无独立 JSON API。正文为 Word 导出富文本，无图片资源。

## 未登录 401 行为（全局请求层）

> 原站实测：未登录访问需登录接口时返回 HTTP 401 + `{code:401, msg:"请登录后操作", data:null}`；前端全局拦截器静默处理，不弹 toast、不跳登录页。

| 接口 | 未登录响应 | 已登录响应 |
|---|---|---|
| `/api/synthesis/themeinfo` | 401 请登录后操作 | 活动数据 |
| `/api/order/order/orderList` | 401 请登录后操作 | 订单列表 |
| `/api/user_collection/user_collection/antMycollection` | 401 请登录后操作 | 藏品列表 |
| `/api/user_collection/user_collection/detail/ids/*` | 401 请登录后操作 | 藏品详情 |
| `/api/crystal_goods/list` | 401 请登录后操作 | 商品列表 |
| `/api/user/commision_info` | 401 请登录后操作 | 返佣信息 |
| `/api/user/ranking` | 401 请登录后操作 | 排行榜 |

未登录仍返回 200 的接口：getConfig、getSeries、getMarketList、afficheList、affichetypelist、blind_box/list、getBanner。

实现位置：`src/api/request.js` 的 NEED_LOGIN_APIS 清单 + isNeedLogin 匹配。
