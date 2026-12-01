# 抽签活动页逻辑调研（h5.kezhi.xyz · 棠梦Dream）

> 调研日期：2026-12-01
> 站点：https://h5.kezhi.xyz　账号：17587881293（TmeLId4n）
> 方式：真机式登录实测（Playwright + 保存的登录态），逐接口抓包 + 逐帧截图 + 反编译页面 JS chunk 核对逻辑
> 原则：全部来自原站真实行为，未臆造；图片已本地化到 `docs/kezhi-resources/draw/`

---

## 一、入口与路由

- 首页金刚区「抽签活动」入口 → `#/pages/activity/draw?thm=7`
- `thm` 参数即活动 id（本次为 7）
- 页面标题栏：返回箭头 + 居中「抽签」，无其他按钮

## 二、页面结构（自上而下）

1. **顶部主图**：活动海报图（`fm_image`，宽Fix 自适应），带白色圆角边框图（`/static/new/market/border.png`）
2. **副标题**：`全民抽签发售重磅来袭！`（粗体居中）
3. **发售流程**：标题带竖线装饰，4 段时间轴卡片（黑=当前阶段，灰=其他，中间 `>` 箭头）：
   | 节点 | 时间（本次） |
   |---|---|
   | 抽签开始 | 12-01 00:00:00 |
   | 抽签结束 | 12-02 23:59:59 |
   | 公布中签 | 12-03 12:00:00 |
   | 开放购买 | 12-03 14:00:00 |
4. **提示文案**：`提示:中签后请及时前往首页发售付款，超时将关闭权益`
5. **参与抽签数**：标题带竖线；右侧灰字「达到公布中签时间时自动开奖」；下方 **7 个独立圆角数字格子**，每位一个数字，不足 7 位前补 0（本次 `0026811` → 抽签后 `0026831`，实时增长，是全部参与人数，不是自己的码）
6. **我的抽签码**：标题带竖线；未抽时显示「暂无抽签码」；抽到后每个码一行 = `抽签码数字`（粗黑）+ 虚线 + `状态标签`（待开签/已中签/未中签）
7. **底部风险提示**（小灰字，固定文案）：风险提示 + 运营中心最终解释权
8. **底部固定操作栏**：
   - 未抽签：单个黑色大胶囊「抽签」
   - 已抽签（次数用完）：左侧黑色胶囊「加签 / 邀请好友」+ 右侧灰色禁用「抽签」

## 三、接口清单（实测）

| 接口 | 方法 | 参数 | 返回 | 用途 |
|---|---|---|---|---|
| `/api/draw/get` | POST | `id`(=thm) | 活动详情对象 | 页面初始化 / 下拉刷新 / 抽签后刷新 |
| `/api/draw/drawRecord` | POST | `id` | 中签记录数组 | 开奖后中签名单滚动 |
| `/api/draw/draw` | POST | `id` | 抽签码字符串，如 `"174748"` | 报名抽签（本次 msg=`报名成功`） |

> 公共前缀 `https://api.kezhi.xyz`；三个接口均 `needBaseUrl:false`（走独立域名）。
> 前端方法名：`getDraw` / `drawRecord` / `draw`（模块 `47fa`）。

### `/api/draw/get` 关键字段（本次实测值）

| 字段 | 值 | 含义 |
|---|---|---|
| `id` | 7 | 活动 id |
| `title` | 全民抽签发售重磅来袭！ | 副标题 |
| `reg_start_time` / `reg_end_time` | 1796054400 / 1796227199 | 抽签开始/结束时间戳 |
| `winning_time` / `purchase_time` | 1796270400 / 1796277600 | 公布中签 / 开放购买时间戳 |
| `content` | HTML 富文本 | 详细规则（点规则跳 `/pages/rules/rules?type=4`） |
| `fm_image` | `/uploads/20261128/....jpg` | 顶部海报图（拼 `https://img.kezhi.xyz` 显示） |
| `switch` | 1 | 活动开关 |
| `initial_draw_count` | 23000 | 参与人数初始值 |
| `all_count` | 26811 | 参与抽签总数（页面数字格子来源，前补 0 到 7 位） |
| `remaining` | 1 → 0 | 当前账号剩余抽签次数 |
| `remaining_invited` | 1 | 邀请好友可得加签次数（控制「加签」按钮显隐） |
| `codeList` | `[]` → `[{code/status...}]` | 我的抽签码列表 |
| `draw_number` / `else_draw_number` | 0 / "99999" | 中签数量相关 |
| `is_run` / `run_time` / `push_queue` | 0 / null / 0 | 开奖运行状态 |
| `rule` 类 | — | 状态：`status=1` 表示已中签 |

### `/api/draw/draw` 返回

- `{"code":1,"msg":"报名成功","time":"...","data":"174748"}`
- `data` 是 6 位抽签码字符串；前端 `split('')` 后逐位弹窗展示

## 四、核心逻辑（反编译 chunk `pages-activity-draw.6da563d6.js` 核对）

### 1. 阶段判断 `startStatus`
`checkTimeBetween(now, reg_start_time*1000, reg_end_time*1000)`：
- `0` = 未开始，`1` = 进行中，`2` = 已结束
- 时间轴高亮：`isCurrentTime(step)` 按 now 落在哪段决定第几个节点变黑

### 2. 倒计时 `countDown`
- 未开始 → `reg_start - now`
- 进行中 → `reg_end - now`
- 已结束/开奖前 → `winning - now`
- 格式：`HH:mm:ss`，超过 1 天显示 `DD天HH:mm:ss`

### 3. 抽签按钮 `canDraw`
```
!drawSubmitting && startStatus===1 && Number(info.remaining)>0
```
- 点击 `open()`：未开始 → toast「暂未开始」；已结束 →「抽签已结束」；次数不足 →「次数不足」；否则 → `draw()`

### 4. 抽签动作 `draw()`
1. `drawSubmitting=true`，显示 loading「抽签中」
2. 调 `POST /api/draw/draw(id)`，返回码字符串 → `num = data.split('')`，`showNum=true`（弹「恭喜你」弹窗）
3. finally：隐藏 loading → **重新调 `getInfo()`**（刷新参与数、抽签码、剩余次数）

### 5. 抽签码状态 `drawStatusText(code)`
- `status==1` → 「已中签」
- 否则若 `now >= winning_time*1000` →「未中签」
- 否则 →「待开签」

### 6. 加签 `showInviteBtn`
```
startStatus===1 && codeLen>0 && [1,2,3,4].includes(remaining_invited)
```
即：抽签中 + 已有抽签码 + 有待邀请名额 → 显示「加签/邀请好友」胶囊，跳 `/pages/invitation/invitation`

### 7. 参与人数数字格子 `recordLengthDigits`
`String(Math.max(0, Number(all_count))).padStart(7,'0').split('')` —— 固定 7 位，前补 0

### 8. 规则说明（接口 `content` 富文本，实测要点）
- 实名且开通汇付钱包的用户免费参与 1 次
- 每成功邀请 1 位好友完成实名认证，额外获得 1 份抽签资格，单账号无上限
- 抽签码越多中奖概率越大，**单账号最多中签 1 次**
- 中签获 1 次「千图慢牛首发购」权益
- 每邀请 3 位有效用户额外得 1 份「棠沐Dream」藏品
- 点规则 → 存 `draw-text` 到 storage → 跳 `/pages/rules/rules?type=4`

### 9. 中签记录 `getRecord()`
`drawRecord(id)` → `record = data.map(a => a.nickname + '已中签')`（滚动展示）
跳记录页：`/pages/activity/record?id=7`

### 10. 下拉刷新
页面有 `onPullDownRefresh() { this.getInfo() }`，走原生下拉刷新重新拉详情。

## 五、实测交互时间线（本次账号）

| 步骤 | 结果 |
|---|---|
| 打开页面 | 参与数 `0026811`，我的抽签码「暂无抽签码」，底部黑色「抽签」按钮 |
| 点「抽签」 | loading「抽签中」→ 弹窗「恭喜你 / 抽签码：1,7,4,7,4,8 / 我知道了」 |
| 点「我知道了」 | 弹窗关闭；参与数变 `0026831`；我的抽签码出现「174748 ---- 待开签」；底部变「加签/邀请好友」+ 灰色「抽签」 |
| remaining | 1 → 0（次数用完） |

> 抽签码弹窗格式：`1,7,4,7,4,8`（每两位逗号分隔，来自 `data.split('').join(',')` 的展示），而"我的抽签码"区显示连写 `174748`。

## 六、本地化资源

`docs/kezhi-resources/draw/`：
| 文件 | 来源 | 尺寸 |
|---|---|---|
| `fm_image.jpg` | `https://img.kezhi.xyz/uploads/20261128/8980280db08456f9fae5c4cdbd2fde11.jpg` | 1320×1794 |
| `border.png` | `https://h5.kezhi.xyz/static/new/market/border.png` | 371×371 |
| `left.png` | `https://h5.kezhi.xyz/static/new/left.png` | 32×32 |
| `right.png` | `https://h5.kezhi.xyz/static/new/right.png` | 13×20 |

截图：`/tmp/kezhi_draw_page.png`（初始）、`/tmp/kezhi_draw_result.png`（抽中弹窗）、`/tmp/kezhi_draw_after.png`（抽后页面）

## 七、对复刻的建议

1. 页面主体 = 海报图 + 4 段时间轴 + 7 位参与数格子 + 抽签码列表 + 底部固定操作栏；文案全部用真实文案。
2. 三个接口按上表用前端 mock 实现（`{code,msg,time,data}` 包裹），`draw` 返回随机 6 位码。
3. 时间轴高亮、倒计时、按钮三态（未开始/进行中/已结束）、抽签码三态（待开签/已中签/未中签）按第四节的判断式实现。
4. 弹窗「恭喜你」+ 逗号分隔抽签码，与签到弹窗风格不同，需单独做。
5. 所有图片用本地化资源，零外链。
