# 苏铁 SutWxApp - 微信小程序 × WordPress 电商桥接方案 项目概览

> **文档版本**: v2.1.0
> **更新时间**: 2026-11-25 (UTC+8)
> **对齐版本**: 小程序 `3.5.20` · WordPress 插件 `0.7.1`
> **定位**: 项目高层概览（背景/目标/技术栈选型/架构设计）；详细规范见 [`specs/`](specs/)，安装部署见 [`INSTALL.md`](./INSTALL.md)

## 目录

1. [项目简介](#项目简介)
2. [背景与目标](#背景与目标)
3. [技术栈与选型理由](#技术栈)
4. [架构设计说明](#架构设计说明)
5. [项目结构](#项目结构)
6. [核心功能模块](#核心功能模块)
7. [开发规范与配置](#开发规范)
8. [版本历史与相关链接](#版本历史)

## 项目简介

**苏铁 SutWxApp** 是一套打通 **微信小程序** 与 **WordPress 网站** 的电商桥接方案，由前后端两端协同组成：

- **微信小程序（前端）**：Apple 极简风格商城，提供文章/商品浏览、搜索、加购、下单、订单跟踪与个人中心等核心体验，支持中英文多语言，主题可由 WordPress 后台下发。
- **WordPress 插件 `sutwx-app-api`（后端）**：以 headless 方式为小程序提供 REST API（`/api/*` 路径、统一 `{code,data}` 包络），承载 `wx.login → JWT` 鉴权、订单管理、微信支付 V3 与商家发货；商品/分类数据源为 WooCommerce，文章为 WP 核心。

> 微信小程序为纯前端应用，使用 JavaScript 开发；WordPress 插件 `sutwx-app-api` 为后端 PHP 代码，需部署在 WordPress 站点运行。本仓库同时包含两端源码，不含 WP 运行时与数据库。后端规范见 [`specs/backend/spec.md`](specs/backend/spec.md)，开发计划见 [`docs/wordpress-plugin/DEVELOPMENT_PLAN.md`](wordpress-plugin/DEVELOPMENT_PLAN.md)。

## 背景与目标

**背景**：WordPress 站点已有商品（WooCommerce）与文章内容，但缺少微信侧的原生购物体验。项目以「复用站点数据、不迁移后端」为前提，用插件把 WP/WC 数据映射为 DTO，经 REST 提供给小程序，避免重复建设商品与订单系统。

**目标**：

- 在微信内提供「浏览 → 搜索 → 加购 → 下单 → 微信支付 → 订单跟踪 → 售后退款」闭环体验；
- 内容（文章/主题/轮播）可由 WP 后台运营，无需发版；
- 前后端契约清晰、可自动巡检，质量门禁覆盖提交与发布；
- 满足微信小程序审核规范（隐私授权、合规域名、支付资质）与可观测要求。

## 技术栈

### 前端技术栈
- 微信小程序原生框架（WXML / WXSS / JS）
- JavaScript（ES6+），不使用 TypeScript：原生框架零编译链，降低工具链与兼容性成本
- Apple 极简设计：令牌单一事实来源为 `styles/tokens.wxss`（`app.wxss` 仅 `@import` 汇聚）
- 状态管理：`utils/store.js` + `wx.setStorageSync`（轻量、无需引入框架）
- 网络请求：`wx.request` + `utils/request.js`（拦截器 / 重试 / LRU 缓存 50 条/300s / 取消 / 并发队列 5）
- 多语言：运行时 JSON 词条 `locales/zh-CN.json` / `en-US.json`；`.po` / `.pot` 仅为翻译模板
- 开发工具：微信开发者工具、VS Code

### 后端技术栈（WordPress 插件 sutwx-app-api）
- PHP（≥ 7.4），WordPress 插件（需 PHP 8.1+ 运行单测），依赖 WooCommerce
- 注册 REST 命名空间 `sutwx/v1`，以 `/api/*` 重写桥接 WP REST API（备选直连 `wp-json/sutwx/v1`）
- 鉴权：`wx.login → JWT` 双 Token（access / refresh）刷新与吊销、Bearer 中间件、IP 限频
- 数据：WooCommerce（商品 / 分类 / 订单 / 支付）、WP 核心（文章 / 分类）；Transients 缓存（内容变更精准失效）
- 小程序通过 `services/*` 调用接口，基地址由 `utils/env.js` 按 develop/trial/release 注入（不再硬编码 `globalData.baseUrl`）；内容端点免登录，订单/支付端点用 `Authorization: Bearer <token>`
- 商品数据源可经 `services/dataSource.js` 在 `mock` / `woocommerce` 间切换

## 架构设计说明

```mermaid
flowchart TB
    subgraph 微信侧
        UI[pages 视图层<br/>9 主包页 + 5 分包页]
        SVC[services 服务层<br/>鉴权/商品/订单/支付/主题]
        UTIL[utils 基础设施<br/>request/auth/monitor/i18n/env]
        MODEL[models DTO 映射层]
        UI --> SVC --> UTIL
        SVC --> MODEL
    end
    subgraph 站点侧
        API[sutwx-app-api 插件<br/>sutwx/v1 命名空间 + /api/* 重写]
        MAP[mappings DTO 映射 + Transients 缓存]
        SEC[Auth Guard / Rate Limit / 日志 / 支付验签]
        DATA[(WordPress + WooCommerce<br/>文章/商品/分类/订单)]
        API --> MAP --> DATA
        API --> SEC
    end
    UTIL -->|HTTPS REST + JWT| API
```

- **分层边界**：视图层只渲染与交互，服务层编排请求，模型层做 DTO 兜底映射，utils 不含业务语义；插件侧路由/映射/鉴权/支付各自归类，加载清单 `includes/class-modules.php` 顺序敏感。
- **数据流**：WC/WP 数据 → 插件 `mappings/map-*.php` → `{code,message,data,...}` 包络 → 小程序 `unwrap()` → `models/*.js` → 页面。写操作按 openid 归属校验，支付回调独立验签链路。
- **部署边界**：小程序包与插件 zip 分别发布；站点运行时与数据库不在本仓库。详见 [架构规范](./specs/architecture/spec.md) 与 [安装部署](./INSTALL.md)。
- 后端插件规范见 [`specs/backend/spec.md`](specs/backend/spec.md)，开发计划见 [`docs/wordpress-plugin/DEVELOPMENT_PLAN.md`](wordpress-plugin/DEVELOPMENT_PLAN.md)

## 项目结构

```
SutWxApp/
├── app.js                  # 小程序入口（App 实例、生命周期、全局数据、主题加载）
├── app.json                # 全局配置（页面路由、tabBar、窗口、分包）
├── app.wxss                # 全局样式（Apple 风格 CSS 变量，主题变量定义处）
├── models/                 # 数据模型与映射层（商品/分类/文章/主题 → 统一 DTO）
├── behaviors/              # 页面复用 Behavior（主题注入 themeBehavior）
├── components/             # 自定义组件
│   ├── empty-state/        # 空状态组件
│   └── product-card/       # 商品卡片组件
├── images/                 # 图片资源
│   └── tabbar/             # tabBar 图标
├── pages/                  # 页面文件（每页含 .js/.wxml/.wxss/.json）
│   ├── home/               # 首页
│   ├── category/           # 分类页
│   ├── product/            # 商品详情页
│   ├── cart/               # 购物车
│   ├── order/              # 订单模块（列表/详情/确认）
│   ├── user/               # 用户中心
│   ├── address/            # 地址管理（分包）
│   ├── settings/           # 设置页（分包）
│   ├── help/               # 帮助中心（分包）
│   └── article/            # 文章列表/详情（分包，rich-text 渲染 WP HTML）
├── services/               # 服务层（API 调用封装，mock/WooCommerce 双源切换）
│   ├── authService.js      # 认证服务
│   ├── productService.js   # 商品服务
│   ├── categoryService.js  # 分类服务
│   ├── postService.js      # 文章服务
│   ├── themeService.js     # 主题服务（/api/theme 拉取与应用）
│   ├── dataSource.js       # 数据源判定（getDataSource）
│   ├── cartService.js      # 购物车服务
│   ├── orderService.js     # 订单服务
│   └── addressService.js   # 地址服务
├── utils/                  # 工具类
│   ├── request.js          # 网络请求封装（拦截器/重试/缓存/取消/队列）
│   ├── richtext.js         # 文章 HTML 安全清洗（rich-text 渲染用）
│   ├── text.js             # 共享工具（toNumber / stripHtml）
│   ├── api.js              # 响应包络解包（unwrap）
│   ├── format.js           # 格式化工具（价格、日期等）
│   ├── monitor*.js         # 监控与错误上报（core/collectors/scheduler/report 等）
│   ├── store.js            # 轻量状态管理
│   └── compress-images.js  # 图片压缩工具
└── locales/                # 多语言文件
    ├── zh-CN.json / en-US.json  # 运行时词条（i18n.js 加载）
    ├── sut-wechat-mini.pot     # 翻译模板
    ├── sut-wechat-mini-zh_CN.po # 中文翻译（模板）
    └── sut-wechat-mini-en_US.po # 英文翻译（模板）
```

## 核心功能模块

### 1. 首页模块（pages/home）
- 轮播图展示
- 分类导航
- 推荐商品列表
- 热门商品展示

### 2. 分类模块（pages/category）
- 分类列表展示
- 分类商品列表
- 商品筛选

### 3. 商品详情模块（pages/product）
- 商品信息展示
- 规格选择
- 加入购物车
- 规格选择 / 库存校验（收藏功能未实现）

### 4. 购物车模块（pages/cart）
- 商品列表展示
- 数量调整
- 删除商品
- 价格计算
- 结算功能

### 5. 订单模块（pages/order）
- 订单列表
- 订单详情
- 订单确认
- 取消订单 / 确认收货

### 6. 用户中心模块（pages/user）
- 用户信息管理
- 地址管理（pages/address）
- 设置页面（pages/settings）
- 帮助中心（pages/help）

### 7. 文章模块（pages/article）
- WordPress 文章列表（`services/postService.js`）
- 文章详情（`rich-text` 渲染经 `utils/richtext.js` 安全清洗的 HTML）
- 帮助中心「养护文章」入口

### 8. 主题换肤（全站）
- 内置 5 套配色预设（`models/theme.js`），WordPress 后台可下发自定义配色
- `themeService.js` 启动加载并缓存；`behaviors/theme.js` 注入各页面根容器 CSS 变量，同步导航栏与 tabBar

## 开发规范

### 代码规范
- 使用 2 空格缩进
- 每行不超过 100 字符
- 文件末尾添加空行
- 使用 `const` / `let`，避免 `var`

### 命名规范
- 文件 / 变量 / 函数：小驼峰（camelCase）
- 类 / 构造函数：大驼峰（PascalCase）
- 常量：全大写下划线（UPPER_SNAKE_CASE）
- 本地存储键：全大写下划线（如 `TOKEN`、`CART`）

### 注释规范
- 关键函数添加中文注释
- 文件头部标注路径与版本号
- 避免无意义注释

### Git 工作流
- main：生产分支，保持稳定
- dev：集成分支
- feature/xxx：功能开发分支
- fix/xxx：缺陷修复分支；hotfix/xxx：紧急生产修复

### 提交规范
遵循 Conventional Commits：`<type>(<scope>): <描述>`（scope 必填），详见 `specs/development/spec.md`。详见仓库根 [`README.md`](../README.md) 与相关规范。

## 项目配置

### 环境要求
- 微信开发者工具：最新稳定版
- Node.js：仅用于运行可选脚本工具（如图片压缩、i18n 处理）
- Git：最新稳定版

> 本项目无需 Bun、TypeScript 编译器或数据库。

### 开发运行
1. 打开微信开发者工具
2. 导入仓库根下的 `SutWxApp/` 目录
3. 配置 AppID（或使用测试号）
4. 在 `utils/env.js` 中确认 develop/trial/release 环境映射（无需硬编码域名）
5. 点击「编译」运行，可「预览」真机调试

### 主要命令
```bash
# 在微信开发者工具中：编译 / 预览 / 上传 / 上传时自动压缩
# 可选：Node 环境下运行工具脚本（如 i18n 校验、图片压缩）
```

## 版本历史

### v2.1.0（2026-11-25）
- 补齐背景/目标/技术栈选型理由/架构设计说明与 Mermaid 架构图；修正 baseUrl、i18n、令牌文件与「商品收藏」等失真描述

### 2026-09-13（文档）
- 新增后端插件规范 `specs/backend/spec.md` 与开发计划 `docs/wordpress-plugin/DEVELOPMENT_PLAN.md`（初期为 v1 只读 MVP 规划；当前已实现 wx.login→JWT、订单与微信支付 V3）
- `api/spec.md` 补全文章/分类接口契约与端点命名空间映射

### v3.0.1 (2026-08-13)
- 清理 TypeScript 死代码，统一为 JavaScript
- 完善项目规范文档，修正技术栈描述与真实代码一致

### v3.0.0 (2026-05-06)
- 完善项目规范文档
- 创建缺失的页面模块（购物车、订单、分类）
- 创建自定义组件
- 完善服务层实现

### v2.0.0
- Apple 极简设计风格重构（本仓库从未引入 Flutter）

### v1.0.0
- 微信小程序初始版本
- 实现基础购物功能

## 相关链接

- 仓库：https://github.com/sutchan/SutWxApp
- 规范文档：`README.md`
- 后端插件规范：[`specs/backend/spec.md`](specs/backend/spec.md)
- 后端插件开发计划：[`docs/wordpress-plugin/DEVELOPMENT_PLAN.md`](wordpress-plugin/DEVELOPMENT_PLAN.md)
- 变更记录：[`CHANGELOG.md`](../CHANGELOG.md)

## 许可证

MIT License
