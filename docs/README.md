# 苏铁微信小程序 (SutWxApp) 文档索引

> **文档版本**: v2.2.0
> **更新时间戳**: 2026-11-25
> **对齐版本**: 小程序 `3.5.20` · WordPress 插件 `0.7.1`
> **说明**: 本目录存放项目全部规范文档与任务清单。本文件是**文档体系入口**；工程规范以 `specs/development/spec.md` 为准，术语以 `GLOSSARY.md` 为准。

---

## 目录结构

```
docs/
├── README.md                # 本文件：文档索引与维护规则
├── AGENTS.md                # 贡献与 AI 助手指南（仓库地图、命令、红线、排障）
├── GLOSSARY.md              # 术语表（统一叫法，避免一词多义）
├── PROJECT_OVERVIEW.md      # 项目概述（背景/目标/技术栈选型/架构设计）
├── 项目概述.md              # 历史兼容入口（已归并至 PROJECT_OVERVIEW.md）
├── INSTALL.md               # 安装部署（环境依赖/配置/多环境/验证）
├── FAQ.md                   # 常见问题与故障排除
├── OPTIMIZATION.md          # 优化建议与未来展望（标准化格式）
├── DOC_REVIEW_CHANGES.md    # 文档审查变更清单（逐文档原因与待确认项）
├── tasks.md                 # 未完成任务清单（23 项 + 责任人/计划完成时间 + 上线门禁）
├── tasks-done.md            # 已完成任务、更新说明与评估快照归档
├── wordpress-plugin/        # WordPress 插件开发计划
│   └── DEVELOPMENT_PLAN.md
├── screenshots/             # README 引用的界面截图
└── specs/                   # 规范文档（按主题分目录）
    ├── api/                 # 接口契约（端点、请求/响应、错误码）
    │   └── openapi.yaml     # OpenAPI 3.0.3 机器契约（24 端点 + DTO + 示例）
    ├── architecture/        # 架构设计（分层、模块边界、数据流）
    ├── backend/             # WordPress 插件规范（目录、路由、部署）
    ├── data/                # 数据模型（DTO 字段、状态机、映射规则）
    ├── design/              # 设计规范（令牌、组件、视觉）
    ├── development/         # 工程规范（单一事实来源）
    ├── features/            # 功能规范（页面与模块职责）
    ├── ops/                 # 运维规范（部署、监控、备份、故障处理）
    ├── project/             # 项目定位与技术栈（设计风格、术语表、附录）
    ├── testing/             # 测试规范（分层、策略、用例约定）
    └── user-guide/          # 用户指南（安装、使用、FAQ）
```

---

## 阅读路径

| 角色 | 建议顺序 |
|------|---------|
| 新加入的开发者 | `PROJECT_OVERVIEW.md` → `INSTALL.md` → `AGENTS.md` → `specs/development/spec.md` → `specs/architecture/spec.md` |
| 改小程序前端 | `specs/development/spec.md` → `specs/features/spec.md`（业务流程图）→ `specs/api/openapi.yaml` → `specs/design/spec.md` |
| 改 WordPress 插件 | `specs/development/spec.md` → `specs/backend/spec.md` → `specs/data/spec.md` → `specs/api/openapi.yaml` |
| 做发布准备 | `tasks.md`（责任人/计划时间）→ `INSTALL.md` → `specs/ops/spec.md` |
| 排查线上问题 | `FAQ.md` → `AGENTS.md` 排障速查 → `specs/ops/spec.md` |
| 了解改进方向 | `OPTIMIZATION.md`（问题/方案/预期/优先级）→ `tasks.md` OPT-* |

---

## 规范文档

| 文档 | 文件 | 内容要点 |
|------|------|---------|
| **工程规范** | `specs/development/spec.md` | 环境、目录组织、命名、编码风格、提交、分支、审查、测试、CI/CD、版本、文档管理 |
| 项目概述 | `PROJECT_OVERVIEW.md` | 背景、目标、技术栈选型理由、架构设计说明（Mermaid）与目录结构 |
| 安装部署 | `INSTALL.md` | 环境依赖清单、本地安装、插件配置、多环境方案、验证矩阵、升级回滚 |
| FAQ | `FAQ.md` | 账户/交易/部署常见问题 + 症状→原因→处置故障排除表 |
| 优化建议 | `OPTIMIZATION.md` | 代码/架构/性能/UX 评估、8 条标准化建议、未来展望 |
| 接口契约 | `specs/api/spec.md` + `specs/api/openapi.yaml` | 24 端点表 + OpenAPI 3.0.3 机器契约（参数/返回/错误码/示例） |
| 架构设计 | `specs/architecture/spec.md` | 技术栈、分层结构、模块边界、数据流、安全与性能概览 |
| 后端插件 | `specs/backend/spec.md` | 插件目录、REST 路由、24 端点契约、鉴权与订单支付现状、部署 |
| 数据模型 | `specs/data/spec.md` | DTO 字段、订单状态机（0–5）、分页包络、映射规则 |
| 设计规范 | `specs/design/spec.md` | 设计令牌、色彩排版、组件视觉规则、违规对照 |
| 功能规范 | `specs/features/spec.md` | 已实现页面与模块、模块间关系、当前未实现能力清单 |
| 运维规范 | `specs/ops/spec.md` | 部署流程、配置常量、监控告警、日志、备份恢复、故障处理 |
| 测试规范 | `specs/testing/spec.md` | 测试分层、环境要求、用例约定、覆盖率口径、缺陷分级 |
| 用户指南 | `specs/user-guide/spec.md` | 安装准备、首次使用、功能操作、开发环境 FAQ |
| 项目规范 | `specs/project/spec.md` | 项目定位、技术栈、Apple 极简设计风格、术语表、附录 |

> **单一事实来源**：命名约定、提交信息、分支管理、代码审查、门禁命令**只在 `specs/development/spec.md` 定义**，其他文档以链接引用，不重复抄写。

---

## 工作流与自动化

工作流的**完整说明以根 `README.md` 的「持续集成与交付（CI/CD）」章节为准**，本处只列文件索引：

| 位置 | 内容 |
|------|------|
| `.github/workflows/ci.yml` | 质量门禁（lint / test / 八项 check / 站点冒烟 / PHP 单测） |
| `.github/workflows/auto-release.yml` | CI 全绿后打 Tag 并派发 Release |
| `.github/workflows/release.yml` | 打包三份交付物、创建 GitHub Release、可选上传体验版 |
| `.github/workflows/site.yml` | 静态站点发布到 GitHub Pages |
| `.github/workflows/miniprogram-deploy.yml` | 手动预览二维码 / 上传体验版 |
| `.github/workflows/health-probe.yml` | 生产 `/api/health` 外部拨测与告警 |
| `.github/dependabot.yml` | npm 与 GitHub Actions 依赖更新 |
| `.github/actions/` | 复用组件：`setup-node` / `build-site` / `upload-miniprogram` |
| `scripts/check-site-dist.js` | 站点产物校验（由 `build-site` 组件调用） |

> 改动工作流或复用组件时，须同步根 `README.md`、`specs/ops/spec.md` 与 `CHANGELOG.md`，并按工程规范升级版本号。

---

## 任务与规划

| 文档 | 内容 |
|------|------|
| `tasks.md` | 仅未完成任务：23 项（优先级、状态、最小交付物、依赖、责任人、计划完成时间）、执行顺序、上线门禁与维护约定 |
| `tasks-done.md` | 已完成任务的完成日期、交付物、实现要点、验收结论，以及历次更新说明与 2026-11-04 评估快照 |
| `wordpress-plugin/DEVELOPMENT_PLAN.md` | WordPress 插件开发计划 |

---

## 文档维护规则

### 命名与格式

- **文件名**：英文 kebab-case（`specs/backend/spec.md`）；中文文件名仅保留历史文件 `项目概述.md`，不再新增
- **文档标题与正文**：中文
- **文档头部元信息**：文档版本、更新时间戳、定位/适用范围
- **引用**：文件用相对链接，代码位置用 `路径:行号`
- **禁止**：同一事实在多处定义（其他位置改为链接引用）

### 更新联动

| 改动 | 必须同步 |
|------|---------|
| 接口路径 / DTO 字段 | `specs/api/spec.md`、`specs/backend/spec.md`、`specs/data/spec.md`、`models/*`、契约测试 |
| 页面 / 组件 | `specs/features/spec.md`、`specs/user-guide/spec.md`、`app.json` |
| 设计令牌 / 样式 | `specs/design/spec.md`、`styles/*` |
| 工具链 / 脚本 / 门禁 | `specs/development/spec.md`、本文件 |
| 部署 / 监控 / 备份 | `specs/ops/spec.md` |
| 版本号 | `package.json`、`app.js`、文件头注释、`README.md` 徽章、`CHANGELOG.md`、插件 `readme.txt` |
| 任务状态 | `tasks.md` → 完成后移入 `tasks-done.md` |

### 文档版本

采用语义化版本 `MAJOR.MINOR.PATCH`：结构变更升 MAJOR，新增章节升 MINOR，文字修正升 PATCH。每次更新在文件头部更新时间戳。

### 评审与归档

- 文档改动与代码改动**同一个 PR** 提交，不在后续 PR 里「顺手补文档」
- 评审时按 `specs/development/spec.md` 的文档联动矩阵逐项核对
- 与代码严重脱节的文档视为缺陷，按 P1 处理

---

## 相关资源

- [项目仓库](https://github.com/sutchan/SutWxApp)
- [微信小程序开发文档](https://developers.weixin.qq.com/miniprogram/dev/framework/)
- [WordPress Coding Standards](https://developer.wordpress.org/coding-standards/wordpress-coding-standards/)

## 联系方式

- 项目负责人：Sut
- 微信：sutwxapp
- GitHub：https://github.com/sutchan/SutWxApp

## 版本历史

| 版本 | 更新日期 | 更新内容 | 作者 |
|------|----------|----------|------|
| 2.2.0 | 2026-11-25 | 六模块文档体系标准化：新增 INSTALL / FAQ / OPTIMIZATION / openapi.yaml，项目概述补背景/目标/选型/架构图，功能与用户指南补 Mermaid 流程图；tasks.md 增加责任人与计划完成时间并登记 11 项新任务 | Sut |
| 2.1.0 | 2026-11-07 | 对齐 3.5.16 / 插件 0.7.1：活动任务改为 12 项未完成清单，规范要点描述同步（api 24 端点、features 未实现能力清单） | Sut |
| 2.0.0 | 2026-11-04 | 重建索引：补齐 11 份 spec 与 AGENTS/GLOSSARY/screenshot 目录，移除已废弃的 OpenSpec 引用，统一术语与维护规则 | Sut |
| 1.0.0 | 2025-12-26 | 初始版本，创建完整的规范文档体系 | Sut |
