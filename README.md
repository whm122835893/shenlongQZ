# 彪子文创复刻项目

用 **Vue3 + Vite** 一比一复刻原站（uni-app H5）的 UI、页面、逻辑与路由。
后端以 **Mock 数据**按原站响应结构实现，**本项目完全独立，不引用原站任何资源域名**。

## 启动

```bash
pnpm install
pnpm dev     # http://localhost:5173
```

## 目录

```
├── docs/                  # 原站分析报告 / API 文档 / 数据库设计
├── src/
│   ├── api/               # 接口封装（经 Mock 层处理）
│   ├── mock/              # Mock 数据层（{code,msg,time,data} 原站结构）
│   ├── router/            # hash 路由（#/pages/xxx/xxx，与原站一致）
│   ├── store/             # Pinia（用户态/token）
│   ├── views/             # 页面（按原站路由组织）
│   │   ├── login/Login.vue      ✅ 已完成（待确认）
│   │   └── index/HomePlaceholder.vue  占位
│   ├── styles/global.css  # 全局样式
│   └── assets/images/     # 原站下载的图片资源（本地化）
```

## 约定

- 样式值取自原站实测（DOM 属性 + 截图取色），在代码中以注释标注
- 每个页面完成后先预览确认，再做下一页
- 接口逐页补充：见 `docs/02-API文档.md`
