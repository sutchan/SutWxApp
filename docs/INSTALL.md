# 安装部署指南

> **文档版本**: v1.0.0
> **更新时间**: 2026-11-25 (UTC+8)
> **对齐版本**: 小程序 `3.5.20` · WordPress 插件 `0.7.1`
> **定位**: 从零搭建开发环境、部署插件、配置多环境与验证交付；生产运行手册见 [运维规范](./specs/ops/spec.md)

---

## 目录

1. [环境依赖清单](#1-环境依赖清单)
2. [本地开发环境安装](#2-本地开发环境安装)
3. [WordPress 插件部署与配置](#3-wordpress-插件部署与配置)
4. [多环境部署方案](#4-多环境部署方案)
5. [验证方法](#5-验证方法)
6. [升级与回滚](#6-升级与回滚)
7. [版本历史](#7-版本历史)

## 1. 环境依赖清单

| 组件 | 版本 / 要求 | 用途 | 备注 |
|------|------------|------|------|
| Node.js | CI 固定 20；`engines.node >= 18`；本机 `.nvmdrc` 为 26.13.1 | 运行 ESLint / Jest / 构建 / 八项门禁 | 推荐与 CI 一致用 20 |
| npm | 随 Node 附带 | 唯一包管理器 | 用 `npm ci`，锁文件 `SutWxApp/package-lock.json` 已入库 |
| 微信开发者工具 | 最新稳定版 | 导入小程序、预览、真机调试、上传 | E2E 需开启自动化端口 |
| PHP | 插件运行 ≥ 7.4；CI 单测矩阵 8.1 / 8.3 | 运行 PHP 八套件单测 | 本地可选，无 PHP 由 CI 承担 |
| WordPress | ≥ 6.0 | 插件宿主（站点侧） | 仓库不含 WP 运行时与数据库 |
| WooCommerce | 最新稳定版 | 商品 / 分类 / 订单 / 支付数据源 | 必须先启用 |
| HTTPS 域名 | 有效证书 + ICP 备案 | 小程序 request 合法域名、支付回调 | 生产必须；staging 可用测试域名 |
| 微信账号资源 | AppID、商户号、APIv3 密钥、商户证书 | 上传发布、微信支付 V3 | 属外部依赖，见 `tasks.md` INF-001/004 |

小程序工程依赖（devDependencies）：`eslint ^10.10.0`、`@eslint/eslintrc ^3.3.7`、`jest ^30.5.1`、`miniprogram-automator ^0.13.0`；仓库根站点依赖仅 `express ^5.2.1`。无 TypeScript / Bun / Docker / 本地 MySQL。

## 2. 本地开发环境安装

```bash
git clone https://github.com/sutchan/SutWxApp.git
cd SutWxApp/SutWxApp        # 小程序工程目录（不是仓库根）
npm ci                      # 按锁文件安装依赖
npm run ci                  # lint + 八项 check + Jest 单测，必须全绿
```

1. 微信开发者工具「导入项目」选择仓库根下的 `SutWxApp/`；AppID 使用真实 AppID 或测试号（`project.config.json` 默认 `touristappid`）。
2. 联调前确认 `utils/env.js` 的环境映射：`develop` / `trial` 指向 staging，`release` 指向生产；本地默认 develop，可在开发者工具切换编译模式。
3. 无后端时 `services/dataSource.js` 支持 `mock` 数据源，可先跑通页面；真实数据需完成第 3 节。
4. 站点预览（可选）：仓库根 `npm install --omit=dev && node build.js && node server.js`，默认 `PORT=3000`（见 `.env.example`）。

> 临时脚本、探针与备份一律放根目录 `.tmp/`（git 已忽略），任务结束清理；不要在根目录散落临时文件。

## 3. WordPress 插件部署与配置

### 3.1 部署步骤

1. 在 WP 后台启用 WooCommerce；将 `sutwx-app-api/` 复制到 `/wp-content/plugins/sutwx-app-api/`（或用 CI 生成的 `dist/sutwx-app-api-v0.7.1.zip` 上传安装）。插件入口为 `sutwx-app-api.php`。
2. 启用插件；到「设置 → 固定链接」点击一次「保存更改」，刷新 `/api/*` 重写规则（插件注册 `sutwx/v1`，`add_rewrite_rule` 把 `/api/(.*)` 重写到 `rest_route=/sutwx/v1/$1`；plain 固定链接不可用）。
3. 在 `wp-config.php` 配置下表常量（存在时后台对应字段只读锁定）：

| 常量 | 用途 | 配置位置 |
|------|------|---------|
| `SUTWX_WX_APPID` | 小程序 AppID | wp-config / 后台设置 |
| `SUTWX_WX_APPSECRET` | code2session 密钥 | wp-config（推荐） |
| `SUTWX_JWT_SECRET` | JWT 签名密钥（≥32 字符） | wp-config（推荐） |
| `SUTWX_WX_MCHID` / `SUTWX_WX_MCH_SERIAL` / `SUTWX_WX_MCH_KEY` / `SUTWX_WX_API_V3_KEY` | 微信支付 V3 商户号、证书序列号、商户密钥、APIv3 密钥 | wp-config（推荐） |

4. 后台「苏铁小程序」设置页配置主题（5 套预设 + 自定义主色/浅色/深色）、运营轮播与支付凭证；主题经 `/api/theme` 下发。
5. 微信公众平台配置 request 合法域名为站点 HTTPS 根域，开启 `__usePrivacyCheck__`（`project.config.json` 已开启），发布《用户隐私保护指引》。

### 3.2 配置校验

```bash
curl -fsS https://<站点根>/api/health        # 期望 version/php/wcActive/payConfigured
curl -fsS "https://<站点根>/api/product/list?page=1&pageSize=20"  # 期望 code:200 + data.list
```

字段与包络定义见 [API 规范](./specs/api/spec.md) 与 [OpenAPI 文件](./specs/api/openapi.yaml)。

## 4. 多环境部署方案

| 环境 | `envVersion` | baseUrl | 监控上报 | 用途 |
|------|--------------|---------|----------|------|
| develop | develop | `https://staging-api.sutchan.com` | 关闭（`app.js` `enableMonitor:false`） | 本地开发与联调 |
| trial | trial | `https://staging-api.sutchan.com` | 开启 | 体验版 / 真机回归 |
| release | release | `https://api.sutchan.com` | 开启 | 生产发布 |

- 映射由 `SutWxApp/utils/env.js` 集中定义，`app.js` 注入 `request.setBaseURL`；未知环境 fallback 到 release。禁止在源码硬编码真实域名。
- 站点侧建议分别部署 staging 与生产两套 WP+WC：staging 用测试商户号/假支付，生产用真实 AppID、商户证书与备案域名。
- 发布链路：`main` 上 `ci.yml` 五 Job 全绿 → `auto-release.yml` 按版本自动打 Tag → `release.yml` 打包站点、插件 zip 与小程序交付物 → `miniprogram-deploy.yml` 手动上传体验版；`site.yml` 发布静态站点到 Pages。
- 密钥通过 GitHub Secrets / Variables 管理（`E2E_RUNNER`、`E2E_CLI_PATH`、上传密钥等），不得入库。

## 5. 验证方法

| 层次 | 命令 / 方法 | 通过标准 |
|------|------------|---------|
| 代码风格 | `npm run lint` | ESLint 0 error |
| 单测 | `npm test` / `npm run test:coverage` | 10 套件 / 137 用例通过 |
| 八项门禁 | `npm run check` | version / config / images / ids / contract / bundle / plugin-version / docs 全绿 |
| 一键 CI 复现 | `npm run ci` | 上述全部通过 |
| PHP 单测 | `php sutwx-app-api/tests/run-*-tests.php`（8 套件） | 全部通过；CI PHP 8.1 / 8.3 双矩阵 |
| 契约 | `npm run check:contract` | 后端 DTO 映射与前端模型字段一致 |
| 端点可达 | `curl -fsS https://<站点根>/api/health` | 200 且四字段齐全 |
| 端到端 | `npm run test:e2e` | 需开发者工具自动化端口；CI 骨架见 QA-008 |
| 负载与缓存 | `npm run test:load` | 输出 P50~P99、限频头基线（待 staging 实测，QA-009） |
| 真机 | 体验版二维码，iOS/Android 主流机型 | 核心 9 主包页 + 5 分包页无阻塞缺陷（FE-009） |

## 6. 升级与回滚

- 升级：拉取新版本 → 备份 WP 数据库与插件目录 → 覆盖 `sutwx-app-api/` → 保存固定链接刷新重写 → 跑第 5 节验证 → 小程序用 `miniprogram-deploy.yml` 上传体验版。
- 回滚：恢复备份插件目录与数据库快照 → 微信公众平台回退版本 → 重新验证 `/api/health` 与订单闭环。支付相关升级须先在 staging 完成 INF-005/006 联调。
- 详细 runbook（备份、升级、回滚、告警处置）见 [运维规范](./specs/ops/spec.md)。

## 7. 版本历史

| 版本 | 更新日期 | 更新内容 | 作者 |
|------|----------|----------|------|
| 1.0.0 | 2026-11-25 | 首版：环境依赖、本地安装、插件部署配置、三环境方案、验证矩阵、升级回滚 | Sut |

