# ICARD（h5.shenyuan.sc.cn）幸运抽奖 —— 逻辑与样式调研

> 调研时间：2026-11-30
> 站点：https://h5.shenyuan.sc.cn （ICARD 数字藏品平台，与原站 tuojinchuan 同一套系统）
> 登录态：账号 17587881293 / 密码 whm981004，user_id=379722，昵称「爱卡xb5PqY36」
> 会话文件：/root/.codebuddy/artifact/recon/sy_session.json
> ⚠️ 调研时活动未开始，奖品配置/规则正文/概率均无法从接口拿到实数，以下为页面结构 + 已抓到的接口 + JS 静态分析结论

## 一、入口与路由

- 底部 Tab「活动」→ `pages/colorfulMix/colorfulMix`（活动聚合页）
- 活动页第二行第一个金刚区「**幸运转盘**」（紫色转盘图标）→ 抽奖页
- 抽奖页路由：`#/pages/drawPrize/drawPrize`
- JS chunk：`https://h5.shenyuan.sc.cn/static/js/pages-drawPrize-drawPrize.9fa70061.js`（重度混淆，样式为 rpx 百分比编码 + unicode 转义）

## 二、页面结构（从上到下）

1. **顶部固定头** `.lottery-header`（fixed，滚动后 `.is-sticky` 变白底黑字）
   - 返回圆钮（半透明白底 + 返回箭头）
   - 标题「幸运抽奖」（32rpx/600/白/letter-spacing 1）
   - 右侧「规则」「记录」两个链接（26rpx 白字）
2. **整页背景** `.page-bg`：`widthFix` 图片铺满，页面主色 `#ff3c32` 大红，视觉是"抽奖活动"主题
   - 顶部横幅：「抽奖 🤖 活动」艺术字 + 机器人形象
3. **抽奖机** `.machine-section`（z-index:3）：蓝色边框老虎机造型，上部玻璃罩里一排彩色精灵球（红/黄/蓝/粉，带高光），罩子下方一个长条按钮区，机身上两个金色按钮「**抽1次**」「**抽5次**」
4. **奖品列表** `.prize-card`：
   - 卡片头「✦ 奖品列表 ✦」：橙色渐变 `linear-gradient(90deg,#ffb14a,#ff7a2e 50%,#ffb14a)`，高 80rpx，字 30rpx/800/白，钻石符号 20rpx
   - 内容区米白底，奖品网格 `.prize-grid`（3 列，gap 20rpx）：每个 `.prize-item` 宽 `(100%-40rpx)/3`，白底圆角 20rpx、边框 2rpx `#efe0cc`，内 `.prize-cover-wrap`(168rpx 高，边框 `#e8d5bc`) + `.prize-name`(24rpx/700/`#5c2e12`)
   - 无数据时显示「暂无奖品信息」（`.empty-text` 24rpx `#d9b08a`）
   - 另有一块 `.qualify-scroll/.qualify-list/.qualify-tag`（资格/持有标签，"is-have" 状态）

## 三、交互与状态（实测）

| 操作 | 结果 |
|---|---|
| 进页面 | 顶部横幅 + 老虎机 + 「活动未开始」提示 + 奖品列表空 |
| 点「抽1次」/「抽5次」 | Toast「暂无抽奖活动」，不发抽奖请求 |
| 点「规则」 | 弹窗「活动规则」，正文为空（接口未返回），按钮「我知道了」（橙渐变 64rpx 圆角），右上角×关闭 |
| 点「记录」 | 弹窗「抽奖记录 / 暂无数据」 |
| 活动未开始时 | 抽奖详情接口返回 `code:-1, msg:"活动未开始"` |

## 四、API（接口路径是 hash，参数带签名）

公共参数（所有接口）：`access_open_id`、`access_token`、`user_id`、`trans_id`(uuid)、`timestamp`(秒)、`sign`(md5 签名)

| hash 路径 | 用途 | 请求参数 | 响应 |
|---|---|---|---|
| `POST /1c6d59c47fcbfd32a789561179afcc12` | 抽奖次数/状态查询（页面加载即调） | 仅公共参数 | `{code:0,msg:"ok",data:0}`（data=次数） |
| `POST /8305f82dcf7bf0a5992b7ba8b6b6f334` | 获取抽奖详情（method:"获取抽奖详情"） | 仅公共参数 | 活动中应返回奖品配置/规则/概率；当前 `code:-1,msg:"活动未开始",data:[]` |
| 抽奖动作接口 | 点「抽1次/抽5次」触发 | 推测 `{times:1\|5}` + 公共参数 | 活动未开始未抓到 |

- API 域名：`https://api.shenyuan.sc.cn/<32位hash>`
- 请求体是 JSON，含 `sign`（MD5 签名，参数拼接后加密，需从 JS 破解签名规则才能无浏览器调用）
- 登录接口：`/ce7e5d632d1c4f41ecb67925fc2ca5ea`（mobile/password/verifycode/invite_code + 公共参数）

## 五、视觉资源

- 页面背景图：老虎机 + 机器人横幅（在 JS 中引用，路径待抓，静态资源多在 `/static/drawprize/` 与 `/upload/`）
- 按钮底图：`/static/drawprize/btn-bg.png`（418×122rpx）
- 精灵球：老虎机玻璃罩内一排彩色球（红/黄/蓝/粉 + 高光），疑似整张图片资源

## 六、抽奖逻辑（推断 + 待活动开始后验证）

1. 页面加载 → 调「抽奖状态」拿剩余次数（data=0 表示当前 0 次）
2. 调「抽奖详情」拿奖品池、规则、活动时间段；若未到时间 → 显示「活动未开始」，按钮禁用
3. 点「抽1次/抽5次」→ 前端校验次数 → 调抽奖接口 → 后端按奖品概率/权重抽奖 → 返回中奖结果
4. 中奖弹窗展示奖品图 + 名称（hold-dialog / bbg 按钮底图），可查看抽奖记录
5. 概率/权重、消耗规则（次数或积分/券）、保底机制：需活动开始后抓接口数据才能确定
