# Changelog

所有重要的项目变更都将记录在此文件中。

## [Unreleased]

暂无未发布变更；已发布内容见下方版本条目。

## [3.5.20] - 2026-11-25

### Added（文档体系标准化，DOC-001 登记）

- **新增 `docs/INSTALL.md`**：环境依赖清单、本地开发环境安装、WordPress 插件部署与配置（常量表 + 只读锁定说明）、多环境方案（`utils/env.js` develop/trial/release 映射）、验证矩阵、升级与回滚。
- **新增 `docs/FAQ.md`**：通用与账户（静默登录、双令牌、多语言、主题下发）、商品/订单/支付（本地购物车、订单状态机 0–5、掉单兜底、未实现能力）、安装部署配置问答，以及症状→原因→处置故障排除表。
- **新增 `docs/OPTIMIZATION.md`**：代码/架构/性能/UX 评估与 8 条标准化优化建议（OPT-001~007，含问题/方案/预期/优先级）。
- **新增 `docs/specs/api/openapi.yaml`**：OpenAPI 3.0.3 机器契约，覆盖 24 端点参数/DTO/错误码/示例（DOC-002 契约校验待 staging 联调）。
- `docs/PROJECT_OVERVIEW.md` 补项目背景、目标、技术栈选型理由与 Mermaid 架构图；`docs/项目概述.md` 归并为历史兼容入口。
- `specs/features/spec.md`、`specs/user-guide/spec.md` 补 Mermaid 业务流程图（DOC-003 真机复核待做）。
- `docs/tasks.md` 登记 4 项文档完善任务（DOC-001~004）与 7 项优化建议（OPT-001~007），全表补责任人与计划完成时间。

### Changed

- 版本同步 3.5.19 → 3.5.20（两个 `package.json`、`package-lock.json`、`app.js`、README 徽章、`docs/README.md` 与 INSTALL/FAQ 对齐版本、`docs/tasks.md`；插件保持 0.7.1）。

## [3.5.19] - 2026-11-23

### Added

- **QA-009 负载演练脚本**：新增 `SutWxApp/scripts/load-test.js`（纯 Node 无依赖），按并发数请求指定端点，统计状态码、P50/P95/P99 延迟、缓存头与 `X-RateLimit-*` 行为并输出 JSON 基线报告；`npm run test:load` 为入口。脚本仅做测量，需在 staging 执行。
- **QA-008 E2E CI 骨架**：新增 `.github/workflows/e2e.yml`，夜间定时 + 手动触发运行四套件并归档报告；未配置 self-hosted Runner（`vars.E2E_RUNNER`）时不创建 Job，避免空跑。微信开发者工具无官方 Linux CI 镜像，真机 CI 仍需外部授权。

### Changed

- **任务状态更新**：`docs/tasks.md` 核对后确认 12 项剩余任务均无整体完成项（验收全部依赖 AppID / 备案 / 商户号 / 真机 / CI 授权等外部资源）；QA-008 / QA-009 的代码侧准备完成并归档至 `docs/tasks-done.md`，任务本体保留在 `tasks.md` 待外部条件。
- 版本同步 3.5.18 → 3.5.19（两个 `package.json`、`package-lock.json`、`app.js`、README 徽章、`docs/tasks.md`、CHANGELOG；插件保持 0.7.1）。

## [3.5.18] - 2026-11-14

### Changed

- **工作流复用组件**：新增 `.github/actions/setup-node`（Node 20 + npm 缓存 + `npm ci`）、`.github/actions/build-site`（构建 + 产物校验）、`.github/actions/upload-miniprogram`（密钥校验、私钥临时化、`miniprogram-ci` 安装与部署）；产物校验抽为 `scripts/check-site-dist.js`，由 CI 与 Pages 部署共用，消除两处校验口径漂移。
- **CI 触发与结构精简**：`ci.yml` 的 push 触发收敛为 `main` / `dev`（特性分支由 PR 覆盖），PHP 8 套单测改为带分组日志的循环步骤，重复的环境准备步骤改由复用组件提供。
- **拨测降噪**：`health-probe.yml` 频率由 5 分钟调整为 15 分钟（约 96 次/天），未配置 `vars.PROBE_URL` 时定时运行不再创建 Job，失败前重试 3 次减少抖动误报，告警补充 HTTP 状态码，排队中的旧运行自动取消。
- **依赖治理**：`.github/dependabot.yml` 为 GitHub Actions 的 minor/patch 更新增加聚合分组，减少 PR 噪音。
- **文档同步**：根 `README.md` 补复用组件清单、发布前置版本同步清单与可选体验版上传说明；`docs/README.md` 新增工作流文件索引；术语表、工程规范、后端规范、运维规范对齐 15 分钟拨测 / 单轮 3 次重试 / 告警含状态码 / 密钥经 `env` 或组件 inputs 传入 / Release 自包含等实况。
- 版本同步 3.5.17 → 3.5.18（两个 `package.json`、`package-lock.json`、`app.js`、README 徽章、`docs/tasks.md`、CHANGELOG；插件保持 0.7.1）。

### Fixed

- **Release 体验版上传**：`release.yml` 自动上传原执行 `preview`（仅生成二维码）且漏装 `miniprogram-ci`，必然失败；改为 `upload`、按需安装依赖、私钥写入 `RUNNER_TEMP` 并以 `trap` 清理，同时校验 AppID。为兼容「手动补发旧 Tag」（其代码无本地组件），`release.yml` 保持自包含，不使用 composite action。
- **Pages 触发面**：`site.yml` 补 `scripts/check-site-dist.js` 与 `.github/actions/build-site/**` 为触发路径，避免构建逻辑变更却未重新部署。

## [3.5.17] - 2026-11-14

### Fixed

- **CI 八项门禁入流水线**：`ci.yml` 的 `checks` Job 由 5 个分散脚本改为 `npm run check`，与本地 `npm run ci` 同源，补齐此前未进 CI 的 `check:images` / `check:ids` / `check:contract` 三项门禁。
- **消除 CI 假绿**：`test` / `test:coverage` 移除 `--passWithNoTests`，「用例是否纳入版本控制」检查由 warning 升级为失败；五个 Job 补 `timeout-minutes`，PHP 语法检查补 `set -o pipefail`。
- **修复 Release 必然失败**：`release.yml` 校验插件包内容时误用 `;` 连接 `grep`，无论校验是否通过都会执行 `exit 1`；改为 `|| { ...; }`。
- **修复补发版本产物错配**：`release.yml` 三种触发方式统一检出目标 Tag 代码（原 `workflow_dispatch` 检出默认分支最新），`concurrency` 按 Tag 归并，打包补 `fail_on_unmatched_files`。
- **打通自动发布链路**：`GITHUB_TOKEN` 推送的 Tag 不会再触发 push 事件工作流，`auto-release.yml` 改为推 Tag 后显式 `gh workflow run release.yml`；闸门限定 push `main` 的 CI、固定检出 `head_sha`、按已验证 SHA 创建 Tag，消除校验与打 Tag 之间的竞态。
- **健康拨测告警**：企业微信请求体改由 Node 序列化 JSON（原手写转义在 shell 双引号中失效），移除会破坏 `GITHUB_OUTPUT` 的多行 `body` 输出，JSON 布尔字段匹配容忍空白。
- **部署密钥安全**：`miniprogram-deploy.yml` 的 Secrets 一律经 `env` 传入，不再直接插值进 shell 脚本；私钥临时文件补 `chmod 600`。
- **交付物与触发面**：`release.yml` 打包排除私钥 / `.env` / `.tmp` 等敏感与中间产物；`site.yml` 补 `SutWxApp/images/**` 与工作流自身为 Pages 触发路径，并补产物与超时校验。
- **修复 Release 说明提取脚本**：根 `package.json` 声明 `"type": "module"`，而 `scripts/changelog-section.js` 仍用 CommonJS `require`，导致 `release.yml` 抽取 CHANGELOG 时必定报 `require is not defined`；改为 ESM 并转义版本号中的正则元字符。

### Changed

- 版本同步 3.5.16 → 3.5.17（根 `package.json` 一并对齐，消除历史漂移；插件保持 0.7.1）。
- README / 运维规范 / 术语表 / 工程规范同步自动发布链路与门禁实况。

## [3.5.16] - 2026-11-07

### 变更

- 目录结构整改：新增 `.tmp/` 忽略目录作为临时/草稿文件统一落位，任务结束后清理；删除根目录空的遗留 `tests/` 目录
- `.gitignore` 补 `/.tmp/` 规则；保留 `fix-*`、`test_fixes.js` 等历史兜底规则
- 文档同步：`AGENTS.md` 仓库地图与临时文件约定、`CONTRIBUTING.md` 新增「临时文件」节、`development/spec.md` 顶层结构补 `.tmp/` 与临时文件红线；明确根 `index.html` 等为 `build.js` 生成物、改 `prototype/` 源文件
- 版本同步 3.5.15 → 3.5.16

## [3.5.15] - 2026-11-07

### 变更

- 全面审查并更新项目文档，与当前代码实况对齐（`docs/` 全量 + 根 `README.md` + `.github/` 社区文档）
- `api/spec.md`：删除旧 `/api/v1/*` 契约与用户名密码注册登录示例，统一为 `sutwx/v1` + `/api/*` 共 24 端点；监控上报端点改为已实现；错误示例改为 `WP_Error` 包络
- `backend/spec.md`：鉴权 / 订单 / 支付 / 运营 / 监控 / 健康端点统一标注已实现，目录树按实际重画，补结构化日志、幂等短锁、Cron 兜底与自动退款
- 重写 `features/spec.md`、`data/spec.md`、`testing/spec.md`、`user-guide/spec.md`：删除虚构的积分 / 社交 / 消息通知、MySQL / Spring / TypeScript 建表与校验、Vitest / Codecov、RBAC / 手机号登录等内容
- `design/spec.md`：令牌事实来源改为 `styles/tokens.wxss`，脏值纠正清单归档为已完成，页面覆盖改为主包 8 页 + 分包 5 页
- `architecture/spec.md`、`project/spec.md`、`ops/spec.md`、`development/spec.md`、`AGENTS.md`、`GLOSSARY.md`：对齐双端同仓、24 端点、CI 五 Job 与八项门禁、自动发布、隐私授权链路与 `utils/env.js` 多环境配置
- `CONTRIBUTING.md` / `PULL_REQUEST_TEMPLATE.md`：提交格式改为 `<type>(<scope>):`、合并方式改为 Squash merge、版本同步清单与自检项补齐
- `CHANGELOG.md`：修正 `[Unreleased]` 位置、合并重复 `[3.2.0]` 标题并补充比较链接
- 版本同步：`package.json` / `package-lock.json` / `app.js` / README 徽章与表格 / `tasks.md` 当前状态 / `CHANGELOG.md`

## [3.5.14] - 2026-11-07

### Added

- COM-001 / FE-010：接入微信用户隐私保护指引——`utils/privacy.js` 统一隐私接口清单与前置授权；新增 `pages/privacy/index` 授权页（同意 / 拒绝 / 查看指引 / 手势返回兜底）；`app.json` 与 `project.config.json` 开启 `__usePrivacyCheck__`；全局 `onNeedPrivacyAuthorization` 监听
- FE-010：用户中心头像改 `chooseAvatar` 选择器、昵称改 `type="nickname"` 输入框；设置页移除伪权限开关，改为官方指引 / 系统权限 / 隐私授权三个真实入口；`getUserProfile`、`makePhoneCall`、`openCustomerServiceChat`、`setClipboardData` 全部补齐前置授权与拒绝兜底
- FE-009：新增最低基础库 2.32.3 运行时提示；上传前流程接入 `check-images.js` 门禁与可选 `assets:compress`

### Changed

- QA-008 降级：运维规范新增 E2E 发版前手动清单（四套件 + 9 页真机矩阵 + 签核表）
- 文档：运维规范新增小程序隐私合规清单（接口 / 调用时机 / 兜底 / mp 后台待填字段）


## [3.5.13] - 2026-11-07

### Added

- **CI 全绿自动发布**：新增 `.github/workflows/auto-release.yml`——`ci.yml` 在 `main` 分支五个 Job（lint / test / 版本与配置校验 / 站点构建冒烟 / PHP 语法与单测）全部成功后，自动按 `SutWxApp/package.json` 版本号创建并推送 `v*.*.*` Tag，由 `release.yml` 接续完成交付物打包与 GitHub Release 创建，发布全程无需手动打 Tag。
- 自动发布闸门具备两条幂等护栏：Tag 已存在（如回溯重跑旧 CI）跳过；CI 运行对应提交已不是 `main` 最新时跳过，由最新运行接管发布。

### Changed

- README「发布流程」更新为自动发布为主、手动推 Tag / `workflow_dispatch` 补发为兜底，并说明发布前置（版本号四处同步 + `npm run ci` 本地自检 + PR 合入 `main`）。

## [3.5.12] - 2026-11-07

### Fixed

- **运行时破图（FE-011 及同类）**：WXML 引用的 14 个本地 PNG 图标从未入库，微信 `image` 不支持 SVG，导致用户中心、商品详情、评价、弹层、首页搜索/分类/空态与操作栏图标全部加载失败。新增 `scripts/generate-ui-icons.js` + `scripts/ui-icons/shapes.js` 复用既有纯 Node 光栅化能力生成图标。
- **图标生成器死循环**：`scripts/tabbar-icons/draw.js` 的 Bresenham 直线以浮点终点 `===` 判等，星形/心形浮点顶点永远无法命中终止条件而挂起；改为整数归一化 + 步数上限双保险。
- **幂等锁泄漏**：`POST /api/order/create` 在「商品为空 / 库存或可购买性校验失败」等失败路径未释放 `clientRequestId` 短锁，用户在 10 秒锁期内重试会被误判为「订单正在创建中」；补齐失败路径释放。
- **jest haste 命名冲突**：仓库根与小程序工程 `package.json` 同名 `sut-wx-app`，jest 扫描时告警；根包更名为 `sut-wx-app-workspace`（CI 工作目录不受影响）。
- **根 `package.json` 版本漂移**：仍为 3.5.10 而小程序已是 3.5.11，现统一为 3.5.12。

### Added

- 新增 `scripts/check-images.js` 资源门禁：校验 WXML 中所有 `/images/*` 引用（含 `{{}}` 动态模板展开）真实存在，并接入 `npm run check` 与 CI，防止破图回归。

### Changed

- 按职责拆分 4 个超过 200 行的运行时源码，对外接口与调用方式不变：
  - 小程序 `services/orderService.js` → 纯辅助函数拆至 `services/orderService.helpers.js`
  - 插件 `class-rate-limit.php` → 计数器读写拆至 `rate-limit/class-rate-limit-counter.php`
  - 插件 `class-rest-pay.php` → 支付/退款回调通知拆至 `pay/class-pay-notify-handler.php`
  - 插件 `class-rest-order-actions.php` → 下单流程拆至 `order/class-order-create.php`、状态流转拆至 `order/class-order-transition.php`
  - 新 trait 统一在 `includes/class-modules.php` 加载清单登记（trait 先于类）
- 任务清单：FE-011 完成并归档至 `docs/tasks-done.md`，版本声明同步至前端 3.5.12 / 插件 0.7.1。

## [3.5.11-p2] - 2026-11-05

### Added

- 后端插件 v0.7.0：下单幂等（clientRequestId 短锁，BE-011）
- 后端插件 v0.7.0：WP-Cron 每 5 分钟掉单兜底查单（BE-012）
- 后端插件 v0.7.0：已支付订单取消自动退款 + /api/pay/refund-notify 退款回调（BE-014）
- 新增支付异常路径单测第 8 套件 `run-pay-exception-tests.php`（QA-006 / SEC-002 审计断言）

### 工程化（第三批：OPS-004~008、SEC-003/004、QA-010）

- OPS-004：运维规范新增生产部署 Runbook（安装/升级/`wp-config` 常量全表/缓存预热/回滚/故障处置）
- OPS-005：新增 `health-probe.yml` 每 5 分钟拨测 `/api/health`，失败推送企业微信机器人；运维规范补告警规则、告警通道与值班响应
- OPS-006：Release 改用 `package-plugin.js` 产物并校验包内 `readme.txt`；新增 `check-plugin-version.js`（插件三源版本一致）；新增可选体验版上传 Job
- OPS-008：新增 `check-docs.js` 巡检端点清单/免鉴权清单/版本声明与代码一致性，接入 `npm run check` 与 CI
- SEC-003：运维规范新增密钥与凭证管理（JWT 双密钥轮换、支付凭证泄露处置、黑名单全量失效、演练模板）
- SEC-004：运维规范新增 WordPress 安全基线（CORS 策略、14 个免鉴权端点清单与防护手段、后台与主机加固项）
- QA-010：清理 13 张未引用图片（释放 278KB）与历史 `bun.lock`，同步 CI 过时注释；`metadata.json` 与 2 个组件经核实保留
- 文档：`api/spec.md` 补齐 24 端点总表与支付异常约定；`development/spec.md` 新增可执行脚本清单


## [3.5.11] - 2026-11-05

### Added

- FE-007：新增 `utils/env.js` 多环境配置表，按 develop/trial/release 自动注入 baseURL
- FE-008：新增 `scripts/check-bundle.js` 主包体积预算校验（1.5MB），接入 `check` 与 CI；`app.json` 配置分包 `preloadRule` 与 `lazyCodeLoading`
- FE-006：`app.js` 启用客户端监控链路（`monitorUtil.init()`），develop 环境默认不上报

### Fixed

- 修复 `monitor-config.js` 上报地址为相对路径的缺陷（wx.request 不支持相对 URL），改为按环境组合绝对地址

### Changed

- 后端插件 v0.6.0：新增 /api/banner/list、/api/health、/api/monitor/data 端点；REST 层结构化错误日志；限频按端点分档（SEC-001）
- CI：新增 `run-platform-tests.php` 第 7 套件与 `check-bundle` 步骤


## [3.5.10] - 2026-11-04

### 修复（核心流程与契约一致性，配套插件 0.5.3）

- **首页数据全为空**：`page.fetch` 未解包 `{code,data}` 包络、分页参数 `pageNum` 与后端 `page` 不符、分类/轮播读裸数组而后端返回 `{list}`、`hasMore` 后端不返回。现统一解包并按 `total` 推算 `hasMore`；轮播字段对齐 WXML 的 `imageUrl`；`/api/banner/list` 缺失时静默降级为空轮播。
- **登录/登出/用户信息失效**：`authService` 路径缺 `/api` 前缀（后端 rewrite 仅匹配 `^api/`），且把整个包络传给 `saveAuth`。现补前缀并用 `unwrap` 解包；登出在 `finally` 中清除本地登录态。
- **分类图标恒空**：后端 DTO 返回 `icon` 字符串，前端只读 WC 原始 `image`，现两者兼容。
- **商品 DTO 被误判重解析**：`type` 为 DTO 与 WC 原始结构共有字段，导致 DTO 被当作原始商品解析而丢价格/图片。改用 DTO 独有字段判定。
- **下单商品 ID 丢失**：`toOrderItems` 只读 `item.id`，购物车项用 `productId`，现两者兼容。
- **购物车静默加错商品**：mock 商品不存在时回退到第一个商品，现返回明确失败。
- **主题永久不更新**：本地主题缓存无 TTL，现加 6 小时有效期。
- **SQL 校验误杀合法文本**：裸 `#`/`--` 会拦截门牌号 `A#301`、备注「加急--勿拆」，现改为「注释符 + SQL 关键字」组合。
- **订单列表筛选 0 被吞**：`params.status` 用真值判断，现改为显式 `undefined/null` 判断（`0` 为「全部」）。
- 清理 12 处 `eqeqeq` 警告：ID 比较改为显式 `String()` 转换后严格相等，保持原有类型宽容语义。

### 重构（拆分 >200 行源码文件）

- 插件：`class-auth-service.php` → 用户资料/用户 meta/Token 黑名单 3 个 trait；`class-jwt.php` → 编码基建 trait；`class-cache.php` → 失效钩子 trait；`class-rate-limit.php` → IP 解析 trait；`class-pay-credentials.php` → 写入 trait；`class-rest-order-actions.php` → 订单装配类 + 独立发货控制器；`class-loader.php` → 模块加载清单 `class-modules.php`。
- 小程序：`pages/home/index.js` 搜索交互拆至 `pages/home/search-handlers.js`，并在 `onUnload` 清理延时器（避免对已销毁页面 `setData`）。
- 说明：`prototype/*.html` 与其构建产物按规范保持单文件自包含（浏览器直接打开即可交互，由 `build.js` 生成），不做拆分。

### 测试

- 新增 `__tests__/regression-2026-11.test.js`：覆盖 SQL 不误杀合法文本、首页轮播规整、下单 items 映射、分类图标契约、商品 DTO 判别。
- 全部 137 个 Jest 用例通过；ESLint 0 error / 0 warning；`check:version`、`check:config`、`check:contract` 均通过。

### 可访问性（调试定位）

- 商品页 8 个 WXML 分片补齐语义化根 ID（`product-actionbar`、`product-info-section`、`product-spec-popup` 等）。

## [3.5.9] - 2026-11-04

### 新增（订单健壮性，配套插件 0.5.2）

- **下单库存校验**：`POST /api/order/create` 现聚合同一商品数量，缺货（已售罄）返回 409 `sutwx_out_of_stock`；开启库存管理时校验数量不超过可用库存，返回 409 `sutwx_insufficient_stock`。

### 文档（项目描述与文案完善）

- 更新仓库级「项目描述」（`package.json` / `metadata.json`）：由「仅微信小程序」修正为「微信小程序 × WordPress 电商桥接方案」，明确项目含微信小程序与配套 WordPress 插件 `sutwx-app-api` 两端。
- `metadata.json` 移除与项目无关的 `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API` 能力声明。
- `README.md` / `docs/PROJECT_OVERVIEW.md` 标题与简介重排为「小程序 + 插件」两端并列结构，补充项目组成与后端技术栈说明。
- 同步版本号至 3.5.9（与 `SutWxApp/app.js` 对齐）。

## [3.5.8] - 2026-11-04

### 新增（订单生命周期补全，配套插件 0.5.1）

- **订单「待收货」状态闭环**：后端新增商家发货能力与确认收货（兼容待发货/待收货）；前端订单列表「待收货」标签与详情「确认收货」按钮已就绪。
- **详情页发货时间展示**：订单 DTO 新增 `deliveryTime`，模型层 `mapWooCommerceOrder` 已映射，详情页「发货时间」区块可正常显示。

### 修复（代码缺陷）

- **下单收货地址省/市/区丢失**：下单快照 `toAddressSnapshot` 补传 `province/city/district`，配合后端写入「省/市/区」，地址不再丢省/市。

## [3.5.7] - 2026-11-04

### 修复（代码缺陷与健壮性）

- **请求缓存跨用户串号（隐私/数据隔离）**：`utils/request.js` 缓存键仅由 `method:url:data` 组成，已登录 GET 响应被全局共享；退出登录后另一用户命中缓存可见前用户资料。现把当前登录 token 纳入缓存键，鉴权接口响应按用户隔离。
- **SQL 注入校验正则过激**：`utils/request-security-sql.js` 原关键字表含 `FROM|WHERE|GROUP|ORDER|INTO|VALUES|LIMIT|ALL|END|CALL|CONVERT|CAST` 等常见英文整词，地址备注/搜索词/商品名含这些词即被误拒。收窄为仅匹配真实注入结构（注释符、堆叠危险动词、`UNION SELECT`、`OR/AND 1=1` 恒真、`DROP/TRUNCATE TABLE`）。
- **XSS 全局清洗误删富文本**：`utils/request-security.js` 的 `sanitizeHtml` 无条件剥离所有 `href/src/style`，导致文章/商品富文本的图片、链接、排版样式全部丢失，与 `richtext.js` 设计意图冲突。现仅移除危险标签/事件处理器、中和危险协议，保留合法链接/图片/样式。
- **商品详情页登录跳转失效**：`behaviors/product-actions.js` 对 tabBar 页 `pages/user/index` 误用 `wx.navigateTo`（tabBar 页不支持），去登录跳转静默失败；改为 `wx.switchTab`。
- **分享卡片打开失败**：`pages/product/index.js` 的 `onShareAppMessage` 路径指向未注册的 `pages/product/detail`，修正为已注册的 `pages/product/index`。
- **立即购买链路断裂（崩溃）**：`behaviors/product-actions.js` 从 `pages/product/utils.js` 错误引入 `buildBuyNowItem`（实际定义于 `pages/product/parts.js`），导致立即购买直接抛 `TypeError`；修正引入路径，并为构建项补充 `price` 字段。
- **立即购买确认页无商品**：`pages/order/confirm.js` 仅读取 URL 参数 `items`，从不读取本地存储的 `buyNowItem`；现增加从 `buyNowItem` 回退读取并在结算后清理。
- **地址选择回写断裂**：`pages/address/format.js` 的 `selectAddressPatch` 写入 `formData.receiverXxx`/`selectedAddress`，但订单确认页数据形态为 `address` 字段且无 `formData`；改为直接写入 `address`，修复从确认页选地址返回后提交被「请选择收货地址」拦截。
- **并发队列泄漏**：`utils/request.js` 仅在成功回调释放队列名额，失败/取消/重试耗尽路径永不释放，多次失败可耗尽并发导致后续请求挂起；`utils/request-retry.js` 在终态统一释放。
- **周期定时器退化**：`utils/request-cache.js`、`monitor-scheduler.js`、`monitor-collectors.js` 中 `(globalObj.setInterval || setTimeout)`，小程序 `wx.setInterval` 不存在，回退为一次性 `setTimeout`，缓存清理/监控自动上报/内存采样仅执行一次；优先使用全局 `setInterval` 恢复周期执行。

### 工程（语义化 ID 与规范对齐）

- 原型 `prototype.html` 补充应用外壳语义化 id（`app-phone`/`app-shell`/`app-navbar`/`app-body`、订单/用户页滚动容器 `orderScroll`/`userScroll`）。
- 全部 13 个页面 WXML 根容器由重复的 `page-root` 改为页面级语义 id（`home-root`/`category-root`/`product-root`/`cart-root`/`order-list-root`/`order-detail-root`/`order-confirm-root`/`user-root`/`address-root`/`settings-root`/`help-root`/`article-list-root`/`article-detail-root`），便于调试定位与端到端测试。

### 版本

- 版本号 3.5.6 → 3.5.7（`package.json`×2 / `app.js` / 各修改文件头注释 / README 徽章 / CHANGELOG）。

## [3.5.6] - 2026-10-14

### 文档（任务清单状态同步）

- `docs/tasks.md` 头部「当前状态」由 `v3.5.4` 修正为真实版本，并补充 openspec 规范目录合入 `docs/` 的本次更新说明。
- `FE-002-b`（9 语种 i18n 资源）确认为唯一剩余阻塞项，依赖外部专业翻译资源。

## [3.5.5] - 2026-10-14

### 文档（openspec 规范目录合入 docs/）

- 将规范文档统一归并至 `docs/`：`openspec/specs/*` 内容现位于 `docs/specs/*`，`openspec/README.md` 与 `项目概述.md` 对应 `docs/README.md` 与 `docs/项目概述.md`。
- 更新全部陈旧路径引用（根 `README.md`、`docs/PROJECT_OVERVIEW.md`、`docs/AGENTS.md`、`docs/wordpress-plugin/DEVELOPMENT_PLAN.md`、`docs/specs/*` 交叉引用、`prototype/*` 原型页、`index.html`/`wireframes.html`、`SutWxApp` 样式注释与后端插件映射注释）；OpenSpec CLI 工作流在 `docs/AGENTS.md` 标注为已弃用。
- 移除 `README.md` 中已不存在的 `TECH_STACK_REPORT.md` / `IMPROVEMENTS_REPORT.md` 死链。

## [3.5.4] - 2026-10-14

### 新功能（订单与支付全流程 FE-004；E2E 脚本交付 QA-003）

- 后端插件（0.4.0 → 0.5.0）：新增 BE-006 订单管理接口（`/api/order/list|detail|create|cancel|confirm`，鉴权 + WC 订单 DTO 映射 + 归属校验 + 状态机流转）与 BE-007 微信支付 V3（`class-wechat-pay-sign` 签名 / `class-wechat-pay-trade` 预支付与查单 / `class-wechat-pay-notify` 验签解密 / `class-pay-order-sync` 幂等落库 / `class-pay-credentials` 凭证配置），附 `run-order-tests.php`、`run-pay-tests.php` 独立单测。
- 小程序前端：新增 `models/order.js`（订单 DTO 映射）与 `services/payService.js`（prepay → `wx.requestPayment` → 查单兜底同步）；`services/orderService.js` 拆出 `orderService.api.js` 并接入 woocommerce 数据源分支；订单确认页提交真实地址快照，列表/详情页「立即支付」接入支付全流程（mock 数据源保留「开发中」提示）。
- QA-003：新增 `scripts/e2e/`（`run-e2e.js` 入口 + 首页/商品/购物车/登录守卫四套件，基于 `miniprogram-automator`），新增 `npm run test:e2e` 脚本与 devDependency；运行需本地微信开发者工具开启服务端口。
- 测试：新增 `__tests__/order.test.js`、`__tests__/pay-service.test.js`（共 21 例）；`npm test` 9 套件 128 例全绿；`npm run lint` 0 error（12 既有 eqeqeq warning）；`npm run check` 版本+配置+契约全过。

## [3.5.3] - 2026-10-14

### 重构（源文件 >200 行拆分，零行为变更）

- `app.wxss`（1272 行）拆分为 `styles/` 下 8 个职责分片（tokens/base/text/layout/spacing/components/components-form/components-feedback），主文件仅保留 `@import` 入口；layout/spacing 再细分 flex/position/visual 与 margin/padding 子分片。
- 页面级样式按区块拆分并改为 `@import` 入口：`pages/product/index.wxss`（765 行）→ 图区/信息/评价/详情参数/底栏/弹窗等 7 分片；`pages/home/index.wxss`（474 行）→ 头部/Banner/分类/商品网格/搜索浮层/搜索建议 6 分片；`pages/address`、`pages/cart`、`pages/help`、`pages/order`（detail/confirm/index）均拆为多分片。
- `pages/product/index.wxml`（293 行）按区块拆为 7 个 `<include>` 分片（共享页面数据作用域，事件绑定不变）。
- `pages/home/index.js` 拆出 `parts-data.js`/`suggestions.js`；`utils/auth-token.js` 拆出 `auth-token-jwt.js`/`auth-token-storage.js`；`utils/request.js` 拆出 `request-401.js`/`request-auth-header.js`/`request-retry.js`。
- 删除误入库的临时校验脚本 `scripts/_scan.mjs`、`scripts/_verify-refs.mjs`。
- 验证：`npm test` 7 套件 107 例全绿；`npm run lint` 0 error（12 既有 eqeqeq warning）；`npm run check` 版本+配置+契约全过。

## [3.5.2] - 2026-10-14

### 修复（QA 收尾：补齐 3.5.1 测试绿灯）

- `utils/request.js`：无 token 且需鉴权时改为返回 rejected Promise（原为同步 throw），修复 `request.test.js` 无 token 拦截用例的契约不符。
- `utils/request-auth.js`：刷新请求失败时归一化为 `token_refresh_failed`，与 `request.js` 兜底「登录已过期，请重新登录」文案对齐。
- `utils/i18n.js`：缺失 key 直接返回原串、不再对其字面量做插值，修复 `i18n.test.js` 占位符保留用例。
- 测试预期对齐实现语义：`auth-token.test.js` 改用合法 JWT 校验 `expiresAt`；`request.test.js` 的 500 文案改为「服务器内部错误」。
- 删除临时验证脚本 `scripts/_verify_request.js`。

## [3.5.1] - 2026-10-14

### 新功能（前端离线降级 FE-003；用户中心真实数据 FE-005；i18n 运行时 FE-002）

- 新增 `SutWxApp/utils/offline-snapshot.js`：将最近成功的 GET 响应持久化到本地存储，网络异常时回退为离线快照避免白屏；与 `request-cache.js`（内存 LRU）互补。`request.js` 在重试耗尽后、`request-api.js` 在成功响应时接入该机制，由 `CONFIG.enableOffline`（默认关闭）控制，`request.enableOffline()` 可开启。
- `SutWxApp/pages/user/index.js` 接入真实 `authService.getUserInfo()`（FE-005）：登录态下从 `/user/info` 拉取资料与积分，本地缓存作为兜底；登出改为统一调用 `authService.logout()` 清理令牌。
- 新增 `SutWxApp/utils/i18n.js` 轻量 i18n 运行时与 `locales/zh-CN.json`、`locales/en-US.json` 两套资源（FE-002），支持 `{var}` 插值与按系统语言/本地偏好自动选语；`app.js` 启动时 `i18n.initLocale()` 初始化 `globalData.locale`。其余 9 语种资源待专业翻译（阻塞项）。

### 测试（QA-001 收尾；QA-002 复核；QA-004 新增）

- 修复 QA-001 假绿：将受控目录外、被 `.gitignore` 忽略的根 `tests/` 有效用例（`request.test.js`/`store.test.js`/`integration.test.js`）迁移至 `SutWxApp/__tests__/`；删除引用已移除 API 的失效 ESM 测试（`authService.test.ts`/`cache.test.ts`/`security.test.ts`）；重写 `request.test.js` 对齐 `request.js v3.5.0` 当前语义（鉴权头、无 token 拦截、401 兜底、状态码分发、重试、拦截器、baseURL、异常边界）；移除 `.gitignore` 的 `/tests` 规则。
- 后端 PHP 单测（`sutwx-app-api/tests/run-auth-tests.php`、`run-cache-tests.php`、`run-mapping-tests.php`、`run-settings-tests.php`）经复核已完整落地，标记 QA-002 完成。
- 新增 `SutWxApp/scripts/check-contract.js`（QA-004）：比对插件 DTO 映射字段与小程序 `models/` 期望字段、列表端点分页包络，接入 `npm run check` 的 `check:contract`。
- 新增 `SutWxApp/__tests__/i18n.test.js` 与 `offline-snapshot.test.js` 覆盖新增模块。

### 工程（OPS-003）

- 新增 `SutWxApp/scripts/package-plugin.js`：解析并校验 `SUTWX_API_VERSION`、清理测试代码（排除 `tests/` 等）后生成标准 zip 至 `dist/sutwx-app-api-v<version>.zip`（自包含 store-only ZIP 写器，跨平台、无外部依赖）；根 `package.json` 增加 `package:plugin` 脚本。

## [3.5.0] - 2026-10-13

### 新功能（前端登录态自动刷新 FE-001；后端插件 0.3.0 → 0.4.0）

- 新增 `SutWxApp/utils/auth-token.js`：登录态令牌存储、JWT `exp` 解析、过期预判（`willExpireSoon`）与读写，作为前端令牌唯一存储源（纯逻辑，便于 Node 单测）。
- 新增 `SutWxApp/utils/request-auth.js`：401 无感刷新与请求重放。access token 过期时静默调用 `/api/auth/refresh-token` 刷新并自动重放原请求一次；刷新失败或无刷新令牌则清除登录态并跳转登录页；并发 401 通过单飞锁仅刷新一次。与 `request.js` 通过延迟 require 避免循环依赖。
- `utils/request.js` 接入自动刷新兜底层；`utils/request-api.js` 错误对象挂载 `statusCode`，并将 401 清理跳转统一收敛至刷新兜底，避免与无感刷新冲突。
- `services/authService.js` 登录态读写统一委托 `auth-token.js`（`saveAuth` / `clearAuth`），消除与请求层的重复实现。
- 后端插件 `sutwx-app-api` 0.4.0：落地微信登录 JWT 签发（`class-jwt.php` / `class-wechat-auth.php`）、Bearer 校验与权限中间件（`class-auth-guard.php` / `class-rest-auth.php`）、AppID/AppSecret 后台配置（`class-credentials.php`）、Transients 缓存与精准失效（`class-cache.php`）、IP 限频与防刷（`class-rate-limit.php`），及对应独立单测（`tests/run-auth-tests.php` / `tests/run-cache-tests.php`）。

### 测试

- 新增 `SutWxApp/__tests__/auth-token.test.js` 与 `request-auth.test.js` 两个 Jest 用例（令牌解析 / 存储 / 单飞刷新 / 重放 / 兜底跳转）。
- `SutWxApp/package.json` 的 Jest `testMatch` 新增 `SutWxApp/__tests__/**/*.test.js`，使新增用例纳入版本控制并消除根 `/tests` 被 `.gitignore` 忽略导致的 CI 假绿（QA-001 部分）。

## [3.4.1] - 2026-09-19

### 修复

- **地址管理页服务引用错配（运行时崩溃）**：`pages/address/index.js` 与 `pages/address/handlers.js` 此前 `require` 认证服务 `authService`，却调用只存在于 `addressService` 的 `getAddressList`/`addAddress`/`updateAddress`/`deleteAddress`，导致地址页 `TypeError`。现改引用 `addressService` 并统一改用 Promise/`await`；`addressService` 各方法补充 `unwrap` 解包，与 `categoryService`/`postService` 等保持一致（同时修正 `pages/order/confirm.js` 对返回值的数组假设）。
- 修正 `services/authService.js` 头注释版本号滞后（3.0.1 → 3.4.1）。

### 重构

- 拆分超 200 行源文件以符合单文件 ≤200 行约定：
  - `utils/request.js`：并发队列控制抽离为 `utils/request-queue.js`；
  - `utils/request-api.js`：公共 API 注册抽离为 `utils/request-methods.js`；
  - `eslint.config.js`：规则集与全局变量常量抽离为 `eslint.presets.js`（并加入 `project.config.json` 打包忽略）。
- 移除已废弃的空目录 `SutWxApp/types/`。

### 版本

- 版本号 3.4.0 → 3.4.1（`SutWxApp/package.json` / `SutWxApp/app.js` / `README.md` 徽章）。

## [3.4.0] - 2026-09-13

### 新功能（后端插件 P2 主题后台配置，插件版本 0.2.0 → 0.3.0）

- 新增 `sutwx-app-api/includes/class-settings.php`：主题配置读写与校验中心。内置 `THEME_PRESETS`（5 套，与小程序 `models/theme.js` 严格对齐）、`THEME_KEYS`（11 个字段白名单），提供 `get_theme_config` / `sanitize_custom` / `sanitize_theme_config` / `update_theme_config`，写入前强制校验 presetId 合法性并清洗 custom 颜色字段（仅保留白名单字段 + 合法十六进制色）。
- 新增 `sutwx-app-api/admin/settings-page.php`：WP 后台「设置 → 小程序设置」页，含 5 套预设下拉 + 11 个字段 `<input type="color">` 自定义色选择器，提交经 `Sutwx_Settings::update_theme_config` 校验后落库 option `sutwx_theme`（带 nonce 防护）。
- `sutwx-app-api/includes/sanitize.php` 新增颜色校验器 `sutwx_is_valid_color` / `sutwx_sanitize_color`（标准化小写十六进制）。
- `sutwx-app-api/includes/rest/class-rest-theme.php` 改用 `Sutwx_Settings::get_theme_config()`，确保 `/api/theme` 返回的 custom 已清洗。
- `sutwx-app-api/includes/class-loader.php` 实现 `register_admin_menu`，注册「小程序设置」菜单并加载设置页。
- 新增独立单测 `sutwx-app-api/tests/run-settings-tests.php`（无需 WP 环境，`php tests/run-settings-tests.php`），覆盖颜色校验、预设/字段常量对齐、custom 字段过滤、整份配置清洗与读写闭环（含非法字段不落库）。
- **验收**：后台切换预设/自定义色并保存后，小程序重启即从 `/api/theme` 拉取新配置，经 `models/theme.js` 解析全站应用（导航栏 + tabBar + CSS 变量）。

### 文件变更
```
新增:
- sutwx-app-api/includes/class-settings.php
- sutwx-app-api/admin/settings-page.php
- sutwx-app-api/tests/run-settings-tests.php

修改:
- sutwx-app-api/sutwx-app-api.php（版本 0.2.0 → 0.3.0，加载 class-settings.php）
- sutwx-app-api/includes/sanitize.php（新增颜色校验器 + 版本）
- sutwx-app-api/includes/rest/class-rest-theme.php（改用 Sutwx_Settings + 版本）
- sutwx-app-api/includes/class-loader.php（实现 register_admin_menu + 版本）
- sutwx-app-api/readme.txt（Stable tag 0.3.0 + Changelog 0.3.0）
- docs/wordpress-plugin/DEVELOPMENT_PLAN.md（P2 勾选）
- openspec/specs/backend/spec.md（版本历史 0.3.0）
- SutWxApp/app.js（版本 3.3.0 → 3.4.0）
- SutWxApp/package.json（版本 3.3.0 → 3.4.0）
- README.md（版本徽章 3.4.0）
- CHANGELOG.md（新增 v3.4.0 条目）
```

## [3.3.0] - 2026-09-13

### 重构（设计规范对齐）

#### 全局样式系统升级（app.wxss v3.0.0 → v3.1.1）
- 补全受控语义色变量：`--error-color/light`、`--success-color/light`、`--warning-color/light`、`--info-color/light`，共 8 个新 token
- 补全品牌衍生渐变 token：`--grad-leaf-1~6`、`--grad-banner-1~3`、`--grad-user-header`，共 10 个新 token（对齐 design/spec.md §4.1.4）
- 纠正 `.bg-secondary` 脏值 `#2a9d8f`（青）→ `var(--background-secondary)`
- 纠正 `.bg-accent` 脏值 `#f4a261`（橙）→ `var(--primary-light)`
- 纠正 `.btn-secondary` 脏值 `#2a9d8f`（青填充）→ 改为白底描边次按钮（`.btn-secondary` 语义回归）
- 全局硬编码状态色（`#F44336`/`#4CAF50`/`#FF9800`）统一变量化（`.bg-error/success/warning`、`.badge-error/success/warning`、`.text-error/success/warning`、`.badge-dot`）
- app.json tabBar `color: #999999` → `#86868B`（对齐 `--text-secondary`）

#### 全站脏值清除（38 处硬编码红/橙/青 → CSS 变量）
- **pages/product/index.wxss**（11 处）：价格/折扣标签/底栏按钮/规格选中态/确认按钮 → 深绿 `var(--primary-dark)` 或主绿 `var(--primary-color)`，`#ff9700`/`#e93b3d` 全部替换
- **pages/order/{index,detail,confirm}.wxss**（15 处）：tab 指示条/状态/金额/操作按钮 → 主绿；订单详情页红橙渐变 → `var(--grad-user-header)`（品牌绿渐变）
- **pages/category/index.wxss**（4 处）：选中态文字/侧栏竖条/价格/加购按钮 → 主绿/深绿
- **pages/user/index.wxss**（2 处）：头部红渐变 → `var(--grad-user-header)`；退出登录 `#e93b3d` → `var(--error-color)`（保留红色语义，因属危险操作）
- **components/product-card/index.wxss**（2 处）：价格/加购按钮 → 深绿/主绿
- **components/empty-state/index.wxss**（1 处）：插画底 + 按钮 → 浅绿底/主绿

#### 硬编码灰阶对齐
- 全仓库 `#333`/`#666`/`#999`/`#f5f5f5`/`#eeeeee` 统一替换为 `var(--text-primary)`/`var(--text-secondary)`/`var(--text-tertiary)`/`var(--background-secondary)`/`var(--border-color)` 对应变量

### 文件变更
```
修改:
- SutWxApp/app.wxss（全局 token 补全 + 脏值纠正 + 版本 3.0.0 → 3.1.1）
- SutWxApp/app.json（tabBar color #999 → #86868B）
- SutWxApp/app.js（版本号 3.2.0 → 3.3.0）
- SutWxApp/package.json（版本号 3.2.0 → 3.3.0）
- SutWxApp/pages/product/index.wxss（11 处脏值清除 + 语义色变量化 + 版本 3.0.0 → 3.1.1）
- SutWxApp/pages/order/index.wxss（7 处脏值清除 + 变量化 + 版本号）
- SutWxApp/pages/order/detail.wxss（5 处脏值清除 + 绿渐变 + 版本号）
- SutWxApp/pages/order/confirm.wxss（4 处脏值清除 + 变量化 + 版本号）
- SutWxApp/pages/category/index.wxss（4 处脏值清除 + 变量化 + 版本号）
- SutWxApp/pages/user/index.wxss（2 处脏值清除 + 绿渐变头部 + 版本号）
- SutWxApp/components/product-card/index.wxss（2 处脏值清除 + 版本号）
- SutWxApp/components/empty-state/index.wxss（1 处脏值清除 + 版本号）
- CHANGELOG.md（新增 v3.3.0 条目）
```

### 影响范围说明
- 视觉上红色/橙色价格与 CTA 全部回归品牌绿（深绿 `#1B5E20`/主绿 `#2E7D32`）
- 唯一保留红色的元素：退出登录按钮（危险语义）、空购物车提示等确认弹窗（error 语义）
- 旧版 `.bg-accent`/`.btn-secondary` 的橙色/青色填充已清除，替换为中性/品牌绿系方案

## [3.2.0] - 2026-09-13
- 新增 `openspec/specs/backend/spec.md`：定义配套 WordPress 插件 `sutwx-app-api` 的架构、目录结构、REST 命名空间映射（`/api/*` ↔ `wp-json/sutwx/v1`）、v1 只读端点契约（商品/文章/分类/主题）、主题后台配置、鉴权与订单预留、安全/缓存/部署要求。
- 新增 `docs/wordpress-plugin/DEVELOPMENT_PLAN.md`：后端插件分阶段开发计划（P0 脚手架 → P1 只读 MVP → P2 主题配置 → P3 鉴权基建 → P4 联调测试 → P5 订单支付预留），含技术决策、验收与风险对策。
- 完善 `openspec/specs/api/spec.md`：补全缺失的「文章 API」「分类 API」契约（与 `services/{post,category}Service.js`、`models/{post,category}.js` 对齐），并新增「端点与后端命名空间映射」说明与后续阶段标注。
- 更新 `openspec/README.md`、`README.md` 索引，链接后端规范与插件开发计划。
- 同步 `openspec/specs/architecture/spec.md`：外部依赖/后端形态章节对齐自研插件 `sutwx-app-api`（命名空间 `sutwx/v1`、数据源切换、阶段基线），服务层补全 `postService`/`themeService`/`dataSource`，部署说明注明插件随站点部署。
- 同步 `docs/PROJECT_OVERVIEW.md`：项目结构树对齐真实代码（补 `models/`、`behaviors/`、`pages/article/`、`postService`、`themeService`、`dataSource`、`richtext` 等），后端说明链接插件规范/计划，补全文章与主题换肤模块说明。


### 新功能（后端插件 P1 内容只读 MVP，插件版本 0.1.0 → 0.2.0）
- `sutwx-app-api/` 新增映射层与字段净化：
  - `includes/sanitize.php`：`sutwx_strip_text`（去标签）、`sutwx_excerpt`（60 字摘要截断）、`sutwx_attachment_url`（附件 ID→URL）。
  - `includes/mappings/map-product.php`：WC 商品 → 商品 DTO（价格/划线价/图集/分类/销量/库存/规格 specs——简单商品默认规格、可变商品按 variation 属性展开，逻辑与小程序 `models/product.js` 对齐）。
  - `includes/mappings/map-post.php`：WP 文章 → 文章 DTO（wp_kses_post 预清洗正文、特色图、60 字摘要、日期/链接/作者/分类）。
  - `includes/mappings/map-category.php`：WC `product_cat` → 分类 DTO（缩略图图标、count/parent/slug/permalink）。
- 6 个内容端点接入真实查询（`/api/theme` 沿用 P0）：
  - `product/list`（WP_Query→`wc_get_product`，支持 page/pageSize/categoryId/keyword）、`product/detail`（404 统一错误包络）。
  - `post/list`（WP_Query，keyword 搜索）、`post/detail`。
  - `category/list`（`get_terms(product_cat)`，parentId 筛选）、`category/detail`。
- 新增独立映射单测 `sutwx-app-api/tests/run-mapping-tests.php`（自建 WP/WC 桩 + 假对象，25+ 断言覆盖字段完整性与缺省过滤，无需 WP 环境可跑）。
- 版本号由 3.1.0 升级至 3.2.0（插件 P1 为 minor 变更）。

## [3.1.0] - 2026-09-13

### 新功能（后端插件 P0 脚手架落地）
- 新增 `sutwx-app-api/` WordPress 插件骨架（独立版本 0.1.0）：
  - `sutwx-app-api.php`：插件入口，声明 `Requires Plugins: woocommerce`（WP 6.5+ 依赖约束）与常量（`SUTWX_API_REST_NS=sutwx/v1` 等）。
  - `includes/class-loader.php`：统一注册 `rest_api_init` 路由、`/api/*` 重写规则（→ `index.php?rest_route=/sutwx/v1/$1`）、激活/停用 flush、后台菜单占位与 WooCommerce 缺失提示。
  - `includes/class-rest-base.php`：统一 `{code,message,data,timestamp,requestId}` 包络与错误处理基类，含分页参数规整（`pageSize` 强制上限 50）。
  - `includes/rest/`：7 个只读路由骨架——`product/{list,detail}`、`post/{list,detail}`、`category/{list,detail}`（占位包络，P1 实现映射）、`theme`（已返回真实默认配置 `{"presetId":"sut-green"}`，达成 P0 验收）。
  - `readme.txt`：安装与 `baseUrl` 配置说明（含「固定链接保存刷新」与 `wp-json/sutwx/v1` 备选直连）。
- 版本号由 3.0.14 升级至 3.1.0（新增插件骨架为 minor 变更）。

## [3.0.14] - 2026-09-13

### 重构（去重，导出契约不变）
- 抽出公共模块：`utils/text.js`（`toNumber`/`stripHtml`）、`utils/api.js`（`unwrap`）、`services/dataSource.js`（`getDataSource`）。
- `services/{product,category,post,theme}Service.js` 移除本地 `unwrap` / `getXxxSource`，改引用共享模块；调用处 `getXxxSource()==="woocommerce"` 统一为 `getDataSource()==="woocommerce"`。
- `models/{product,category}.js` 移除本地 `toNumber` / `stripHtml`；`models/post.js` 的 `stripHtmlToText` 改用共享 `stripHtml`（保留同名导出别名）。既有单测依赖的 `module.exports` 导出名保持不变。

## [3.0.13] - 2026-09-13

### 修复（运行时可用性与一致性）

- 解码 7 个被 HTML 实体转义的 WXML（`pages/category|cart/index.wxml`、`pages/order/{index,detail,confirm}.wxml`、`components/{product-card,empty-state}/index.wxml`），恢复页面可渲染。
- 对齐首页与用户页 JS↔WXML 契约（字段名与方法名），补全缺失事件处理函数，修复分类/商品列表为空问题。
- 修复 `pages/settings|address/index.js` 的 require 越级（`../../../services` → `../../services`）。
- 接线请求层 `baseURL`（`app.js` 启动时注入 `globalData.baseUrl`，`buildRequestConfig` 拼接相对路径），并守卫 `process.env` 访问避免小程序环境抛错。
- 修复失效跳转目标：`/pages/product/detail` → `pages/product/index`；`/pages/auth/login` → `pages/user/index`；不存在的 `search/poster/settings` 子页改为「功能开发中」提示。
- 修复 `utils/richtext.js` 锚点闭合标签不匹配（`<a>` 整体配对处理）与 `models/post.js` 空白折叠正则转义错误。
- 修正 `project.config.json` 的 `packOptions.ignore`（已删的 `.eslintrc.js` → `eslint.config.js`）。
- 用户页版本文案「苏铁 v1.0.18」→「苏铁 v3.0.13」。

## [3.0.12] - 2026-09-13

### 变更内容

#### 文章 HTML 渲染层（WordPress 内容展示）
- 新增 `utils/richtext.js`：`sanitizeArticleHtml` 文章正文安全清洗，保留 `<img src>`/`<a href>`（仅 http(s)），移除危险标签/事件属性/危险协议；区别于 `request-security.sanitizeHtml`（激进移除所有 src/href，用于接口字段）。
- 新增 `models/post.js`（`mapWpPost`/`mapWpPosts`）与 `services/postService.js`（mock/woocommerce 切换，调 `/api/post/list`、`/api/post/detail`），演示数据抽至 `postService.mock.js`。
- 新增文章列表页与详情页 `pages/article/{list,detail}`，详情页用 `rich-text` 渲染安全清洗后的 HTML；`app.json` 分包注册两页，`pages/help/index` 增加「养护文章」入口。

#### tabBar 图标
- 新增 `scripts/tabbar-icons/`（draw.js 无依赖 PNG 编码器 + shapes.js 形状定义）与 `scripts/generate-tabbar-icons.js`，生成 8 个品牌线性 PNG 图标（home/category/cart/user × 灰/绿）覆盖原占位图（微信原生 tabBar 仅支持本地 PNG）。

## [3.0.11] - 2026-09-13

### 变更内容

#### 后端对接：分类服务对接 WooCommerce（对称商品服务）
- 新增 `models/category.js`：将 WordPress/WooCommerce REST 分类对象映射为统一分类 DTO（`mapWooCommerceCategory` / `mapWooCommerceCategories`，含图标、数量、父级、slug、permalink）。
- `categoryService.js` 由纯 mock（v3.0.0）升级为支持 `mock` / `woocommerce` 数据源切换（读取 `globalData.productSource`），WooCommerce 路径调用 `/api/category/list`、`/api/category/detail`（由配套 WP 插件映射）。
- 演示数据抽离至 `categoryService.mock.js`（与 `productService.mock.js` 结构对齐）。
- 新增 `__tests__/category.mapper.test.js` 覆盖映射纯函数（含缺省/无效项过滤），单测基线 +7 用例。

## [3.0.10] - 2026-09-13

### 变更内容

#### 工程配置
- 新增 `SutWxApp/eslint.config.js`（ESLint 10 扁平配置，完全自包含、不含任何外部 `require`）：因 eslint 10 已将 `@eslint/js`/`globals`/`@eslint/eslintrc` 移出运行时依赖（仅留在 devDependencies），`npm ci` 树中不存在这些包，故 recommended 规则与 node / 微信小程序全局变量全部就地内联，精确复刻原 `.eslintrc.js` 在 eslint 8 下的行为；原 `.eslintrc.js` 删除（避免双规则源）。`npm run lint` 恢复至 0 error / 11 warning 基线。
- `package.json` 的 `lint` / `lint:fix` 脚本移除 flat config 下已废除的 `--ext .js` 参数。
- 版本单一来源同步：package.json / app.js globalData.version / README 徽章统一至 3.0.10。

## [3.0.9] - 2026-09-12

### 变更内容

#### 源代码按职责拆分（单文件 ≤200 行）
- `utils/request.js`（738 行）拆分为：`request-config.js`（共享配置）、`request-platform.js`（wx 环境辅助）、`request-cache.js`（LRU 缓存）、`request-security.js`（CSRF / XSS / SQL 注入防护）、`request-cancel.js`（取消令牌）、`request-api.js`（配置组装与公共 API 注册）、`request.js`（主模块编排）。
- `utils/monitor.js`（557 行）拆分为：`monitor-config.js`、`monitor-utils.js`（会话/系统信息工具）、`monitor-core.js`（上报核心）、`monitor-collectors.js`（网络/FPS/内存/页面/API 采集器）、`monitor.js`（主模块编排）。
- `services/productService.js` 与 `services/orderService.js` 的商品/订单演示数据抽离至 `*.mock.js`。
- `pages/product/index.js`（410 行）加载与交互逻辑分别下沉到 `behaviors/product-loaders.js` 与 `behaviors/product-actions.js`。
- `pages/address/index.js` 校验/格式化/回调抽离至 `validators.js` / `format.js` / `handlers.js`。
- `pages/cart/index.js` 金额与数量计算抽离至 `calc.js`。
- `app.js` 存储/主题/登录/带鉴权请求逻辑抽离至 `helpers.js`。
- 拆分后各模块保持导出契约不变，ESLint 与 Jest 门禁全绿。

## [3.0.8] - 2026-09-12

### 变更内容

#### 项目结构精简：原型目录归一
- 高保真原型三件套统一归集至仓库根 `prototype/` 目录，作为项目唯一原型目录：
  - `prototype.html`：核心 6 页（首页 / 分类 / 商品详情 / 购物车 / 订单确认 / 我的）
  - `prototype-extra.html`：扩展 5 页（订单列表 / 订单详情 / 地址管理 / 设置 / 帮助中心）
  - `wireframes.html`：组件库规范（基础 10 / 复合 6 / 业务 6 组件 + 使用规则）
- 根目录旧版 `prototype/prototype.html`（v3.1.0 首轮版）由 v3.1.1 最新版覆盖
- 删除空的 `openspec/prototype/` 目录，`openspec/` 回归规范文档单一职责
- 新增 `prototype/README.md` 原型目录索引：文件清单、设计依据（设计令牌与语义色策略）、维护约定
- README「相关文档」区补充原型三件套链接

### 新增功能：CI/CD 流水线

#### 持续集成（GitHub Actions）
- 新增 `.github/workflows/ci.yml`：push（main / dev / feature / fix / hotfix）、PR 与手动触发，执行 ESLint 检查、Jest 单元测试（覆盖率报告归档）、版本号与小程序配置校验三项门禁。
- 新增 `SutWxApp/scripts/check-version.js`：比对 `package.json`、`app.js` 的 `globalData.version`、README 版本徽章、`CHANGELOG.md` 首个版本小节，并支持校验发布 Tag 与版本号一致。
- 新增 `SutWxApp/scripts/check-config.js`：校验全部 JSON 可解析、页面四件套完整、tabBar 图标存在且不超过 40KB、分包与 sitemap 指向文件存在、页面是否被 `app.json` 引用。
- 修复 `app.json` tabBar 引用的 `images/tabbar/cart.png`、`cart-active.png` 缺失（会导致开发者工具资源缺失报错），补齐为与其余图标一致的占位图。

#### 持续交付
- 新增 `.github/workflows/release.yml`：推送 `v*.*.*` Tag 时校验 Tag 与版本号一致，并抽取 `CHANGELOG.md` 对应小节自动创建 GitHub Release。
- 新增 `.github/workflows/miniprogram-deploy.yml`：手动触发，经 `miniprogram-ci` 生成预览二维码或上传体验版，需配置 `MINIPROGRAM_PRIVATE_KEY`（必填）与 `MINIPROGRAM_APPID` Secret；私钥运行期临时落盘并在结束后清理。
- 新增仓库根 `scripts/changelog-section.js`（发布说明抽取）与 `SutWxApp/scripts/deploy.js`（预览 / 上传实现）。

#### 工程与依赖治理
- `SutWxApp/package.json` 新增 `check`、`ci`、`test:coverage`、`deploy:preview`、`deploy:upload` 脚本，并声明 `engines.node >= 18`。
- `project.config.json` 补充 `packOptions.ignore`，上传时忽略 `__tests__`、`scripts`、`node_modules`、`package*.json` 等开发文件，减小代码包体积。
- 新增 `.github/dependabot.yml`：npm 开发依赖与 GitHub Actions 每周检查更新。
- `.gitignore` 增加上传私钥、预览二维码与覆盖率产物忽略规则。
- `.eslintrc.js` 为工程脚本放开 `no-console`，并忽略 `coverage/` 产物。

#### 代码质量：ESLint 门禁清零
- 修复历史遗留的 138 个 ESLint error，使 CI 代码检查门禁可直接启用：
  - 单元测试文件补充 Jest 环境声明，消除批量 `no-undef`
  - 补充 `Behavior`、`getCurrentPages`、`window`、`requestAnimationFrame` 等小程序与宿主环境全局声明
  - `utils/compress-images.js` 按 Node ESM 构建脚本单独处理，并加入上传忽略清单（不随代码包上传）
  - 清理未使用变量（`app` / `that` / `request` / `addressId` / 订单操作空回调中的 `id`）与失效的 TypeScript 注释指令
- 当前状态：`npm run lint` 0 error / 11 warning（warning 均为 `eqeqeq` 松比较，源于小程序 dataset 取值为字符串的场景，保留原逻辑）

### 文件变更
```
新增:
- prototype/README.md
- prototype/prototype-extra.html
- prototype/wireframes.html
- .github/workflows/ci.yml
- .github/workflows/release.yml
- .github/workflows/miniprogram-deploy.yml
- .github/dependabot.yml
- scripts/changelog-section.js
- SutWxApp/scripts/check-version.js
- SutWxApp/scripts/check-config.js
- SutWxApp/scripts/deploy.js
- SutWxApp/images/tabbar/cart.png
- SutWxApp/images/tabbar/cart-active.png

修改:
- prototype/prototype.html（覆盖为 v3.1.1 最新版）
- README.md
- CHANGELOG.md
- .gitignore
- .github/CONTRIBUTING.md
- SutWxApp/package.json
- SutWxApp/app.js
- SutWxApp/.eslintrc.js
- SutWxApp/project.config.json
- SutWxApp/pages/address/index.js
- SutWxApp/pages/order/index.js
- SutWxApp/pages/settings/index.js
- SutWxApp/pages/user/index.js
- SutWxApp/services/cartService.js
- SutWxApp/services/orderService.js
- SutWxApp/utils/store.js
- openspec/specs/ops/spec.md
- openspec/specs/testing/spec.md
- openspec/specs/development/spec.md

删除:
- openspec/prototype/（空目录）
```

## [3.0.7] - 2026-09-12

### 新增功能：WordPress 后台可配置主题换肤

#### 内置多套默认配色预设
- 新增 `models/theme.js`：内置 5 套默认配色预设（苏铁绿 / 天空蓝 / 暖阳橙 / 紫罗兰 / 石墨黑），并支持后端 `presetId` + `custom` 色值合并解析（`resolveTheme`）、CSS 变量字符串生成（`toCssVars`）。
- 新增 `services/themeService.js`：从 `/api/theme` 拉取主题配置（缓存优先、失败回退默认），并在 `app.js` 启动时写入 `globalData.theme` / `themeStyle`，动态下发到导航栏（`wx.setNavigationBarColor`）与 tabBar（`wx.setTabBarStyle`）。
- 新增 `behaviors/theme.js`：页面 Behavior，从 `globalData.themeStyle` 读取 CSS 变量声明并注入页面根容器，实现全站动态换肤。

#### 全站页面接入
- 11 个页面（首页 / 分类 / 商品详情 / 购物车 / 订单列表 / 订单详情 / 订单确认 / 用户中心 / 地址 / 设置 / 帮助）根容器绑定 `themeStyle`，并在 JS 注册 `themeBehavior`。

#### 文档与测试
- 新增单元测试 `__tests__/theme.mapper.test.js` 覆盖预设解析、后端配置合并、CSS 变量生成。
- `api/spec.md` 新增「主题接口」端点与契约。
- `features/spec.md` 新增「2.5 主题换肤」功能需求。
- README 补充主题换肤说明与项目结构。

### 文件变更
```
新增:
- SutWxApp/models/theme.js
- SutWxApp/services/themeService.js
- SutWxApp/behaviors/theme.js
- SutWxApp/__tests__/theme.mapper.test.js

修改:
- SutWxApp/app.js
- SutWxApp/pages/home/index.js + .wxml
- SutWxApp/pages/category/index.js + .wxml
- SutWxApp/pages/product/index.js + .wxml
- SutWxApp/pages/cart/index.js + .wxml
- SutWxApp/pages/order/index.js + .wxml
- SutWxApp/pages/order/detail.js + .wxml
- SutWxApp/pages/order/confirm.js + .wxml
- SutWxApp/pages/user/index.js + .wxml
- SutWxApp/pages/address/index.js + .wxml
- SutWxApp/pages/settings/index.js + .wxml
- SutWxApp/pages/help/index.js + .wxml
- SutWxApp/package.json
- openspec/specs/api/spec.md
- openspec/specs/features/spec.md
- README.md
- CHANGELOG.md
```

## [3.0.6] - 2026-09-12

### 新增功能：支持 WordPress WooCommerce 商品

#### 商品数据接入 WooCommerce
- 新增 `models/product.js`：`mapWooCommerceProduct` / `mapWooCommerceProducts` 将 WooCommerce 商品（WP REST `wp-json/wc/v3/products`）映射为小程序统一商品 DTO（价格、原价、图集、分类、库存、SKU、规格、评分、富文本详情）。
- `services/productService.js` 增加数据源开关：默认 `mock`；当 `app.js` 的 `globalData.productSource` 设为 `woocommerce` 时，调用 `/api/product/list`、`/api/product/detail`（由配套 WP 插件映射）并经 `models/product.js` 映射后返回。
- 商品详情页 `pages/product/index.js` 改为经 `productService.getProductDetail` 获取并映射，统一列表与详情的数据来源；mock 商品补充 `specs` 以保证规格/加购可用。
- 新增单元测试 `__tests__/product.mapper.test.js` 覆盖映射与容错。

#### 文档同步
- `data/spec.md` 新增「WooCommerce 商品实体映射」字段对照表。
- `api/spec.md` 新增「WooCommerce 商品接口」端点与契约说明。
- `features/spec.md` 新增「2.4 WooCommerce 商品」功能需求。
- `architecture/spec.md` / `user-guide/spec.md` 补充 WooCommerce 数据源说明。

### 文件变更
```
新增:
- SutWxApp/models/product.js
- SutWxApp/__tests__/product.mapper.test.js

修改:
- SutWxApp/services/productService.js
- SutWxApp/pages/product/index.js
- SutWxApp/app.js
- SutWxApp/package.json
- openspec/specs/data/spec.md
- openspec/specs/api/spec.md
- openspec/specs/features/spec.md
- openspec/specs/architecture/spec.md
- openspec/specs/user-guide/spec.md
- README.md
- CHANGELOG.md
```

## [3.0.5] - 2026-09-12

### 文档完善（WordPress 对接准确性）

#### 校正接口与鉴权描述（参考微慕 Minapper/Watch-Life）
- 架构规范、API 规范将「裸 `wp-json/wp/v2/` 桥接」更正为「配套 WordPress 插件注册的自定义 REST 命名空间（如 `wp-json/<plugin>/v1/`；核心 `wp-json/wp/v2/` 亦可复用）」
- 鉴权说明由「JWT」补充为「微信 `wx.login` code 换取 token 或 JWT」
- 架构规范「WordPress 后端与内容渲染」补充参考实现链接（微慕 Minapper/Watch-Life + 配套插件 `rest-api-to-miniprogram`；文章 HTML 渲染采用 `wxParse`）
- README「相关文档」新增 WordPress 对接参考实现链接

### 文件变更
```
新增:
（无）

修改:
- openspec/specs/architecture/spec.md
- openspec/specs/api/spec.md
- README.md
- SutWxApp/app.js
- SutWxApp/package.json
- CHANGELOG.md
```

## [3.0.4] - 2026-09-12

### 文档完善

#### 明确 WordPress 后端定位
- 在项目规范、架构规范、README、项目概览、API 规范、数据规范中补充「后端为 WordPress 网站（headless CMS）」说明
- 说明接口约定：内容以 `/api/*` 暴露（由 WordPress 插件或反向代理桥接 WP REST API `/wp-json/wp/v2/`），鉴权 `/auth/*`（JWT）
- 架构规范新增「WordPress 后端与内容渲染」章节，补全「内容渲染与排版优化（核心能力）」：HTML→WXML 渲染、`sanitizeHtml` 安全清洗、排版规范与图片优化
- 数据规范新增「WordPress 内容实体映射」（文章/页面/分类/媒体/自定义文章类型）
- 修正陈旧的 `openspec/项目概述.md` 技术栈（原 Node.js+Express+MySQL 等虚构内容）与项目背景，对齐 WordPress 内容展示定位

### 文件变更
```
新增:
（无）

修改:
- README.md
- openspec/specs/project/spec.md
- openspec/specs/architecture/spec.md
- openspec/specs/data/spec.md
- openspec/specs/api/spec.md
- openspec/项目概述.md
- docs/PROJECT_OVERVIEW.md
- SutWxApp/app.js
- SutWxApp/package.json
- CHANGELOG.md
```

## [3.0.3] - 2026-09-12

### 变更内容

#### 项目结构精简
- 高保真原型统一迁移至仓库根 `prototype/` 目录，作为项目唯一原型目录
- 删除仓库根 `prototype.html` 重定向占位页（迁移后已无必要）
- 删除空的 `openspec/prototype/` 目录，规范文档目录职责更单一
- README 原型链接同步更新为 `prototype/prototype.html`

#### 版本同步
- `SutWxApp/package.json` 版本号升至 3.0.3
- `SutWxApp/app.js` 头注释与 `globalData.version` 同步至 3.0.3

### 文件变更
```
新增:
- prototype/prototype.html

删除:
- prototype.html（根目录重定向占位页）
- openspec/prototype/prototype.html

修改:
- README.md
- CHANGELOG.md
- SutWxApp/package.json
- SutWxApp/app.js
```

## [3.0.2] - 2026-08-13

### 修复内容

#### 安全与存储统一
- 移除 utils/store.js 中 XOR 混淆伪安全层，统一 token 为明文单键存储
- 解决 authService 写明文、store.commit 写混淆、request.js 读明文三者路径不一致的隐患
- app.js 关闭调试日志（debug:false），清理生产相关 console.log

#### 监控修复
- 修复 utils/monitor.js 监控上报递归陷阱（上报请求被 monitorApi 包裹器递归触发）
- 清理 addToBuffer 中 reportData 浮空 Promise

#### 请求层重构
- pages/product/index.js、pages/home/index.js 改用 utils/request.js 封装（真实 CancelToken + 自动鉴权/CSRF）
- product/index.js、home/index.js 按职责拆分为 parts.js / utils.js 子模块（单文件≤200行）
- utils/request.js 新增 isCancel 静态方法，统一取消判定

#### 工程化
- 新增 package.json（lint/test 脚本）、.eslintrc.js 质量门禁
- 新增 __tests__ 纯函数单元测试（product/home utils、format）

### 文件变更
```
新增:
- SutWxApp/package.json
- SutWxApp/.eslintrc.js
- SutWxApp/__tests__/product.utils.test.js
- SutWxApp/__tests__/product.parts.test.js
- SutWxApp/__tests__/home.utils.test.js
- SutWxApp/pages/product/utils.js
- SutWxApp/pages/product/parts.js
- SutWxApp/pages/home/utils.js
- SutWxApp/pages/home/parts.js

修改:
- SutWxApp/utils/store.js
- SutWxApp/utils/monitor.js
- SutWxApp/utils/request.js
- SutWxApp/app.js
- SutWxApp/pages/product/index.js
- SutWxApp/pages/home/index.js
- SutWxApp/pages/order/confirm.js
- README.md
```

## [3.0.1] - 2026-08-13

### 修复内容

#### 构建与死代码清理
- 删除未引用的 TypeScript 死代码（services/*.ts、utils/request.ts、security.ts、monitor.ts、cache.ts、types/），统一运行体系为 JavaScript
- 补齐缺失的 JS 运行依赖文件：utils/request.js（网络请求）、utils/monitor.js（监控上报）、services/authService.js（认证服务）
- 新增缺失配置：sitemap.json、project.config.json（此前 app.json 引用 sitemap.json 但文件不存在）

#### 安全加固
- 移除 services/authService.ts 中硬编码的 appSecret 密钥，认证改为由后端签发 token
- utils/store.js 接入敏感字段（token）混淆存储，避免明文落盘被直接读取
- utils/request.js 保留 XSS/SQL 注入防护与 CSRF 校验能力

#### 配置治理
- 清理 app.json 中未使用的定位权限（scope.userLocation、requiredPrivateInfos）及冗余 scope/key 字段
- 修正 appid 占位，移除非标准 app.json 字段（name/versionName/versionCode/description/main/bundleName）

#### 版本统一
- README 版本徽章与文件头注释统一至 3.0.1

### 文件变更
```
新增:
- SutWxApp/utils/request.js
- SutWxApp/utils/monitor.js
- SutWxApp/services/authService.js
- SutWxApp/sitemap.json
- SutWxApp/project.config.json

删除（未引用死代码）:
- SutWxApp/services/*.ts
- SutWxApp/utils/request.ts
- SutWxApp/utils/security.ts
- SutWxApp/utils/monitor.ts
- SutWxApp/utils/cache.ts
- SutWxApp/types/wechat-miniprogram.d.ts

已修改:
- SutWxApp/app.json
- SutWxApp/app.js
- SutWxApp/utils/store.js
- README.md
- CHANGELOG.md
```

---

## [3.0.0] - 2026-07-01

### 重大更新

#### 代码质量优化
- 修复 WXML 模板中 `.toFixed()` 方法不兼容问题（微信小程序 WXML 不支持直接调用对象方法）
- 新增价格格式化工具函数 `utils/format.js`，统一管理价格显示逻辑
- 所有页面价格显示改为预格式化的文本字段，提升性能和兼容性

#### 版本升级
- 全局版本号统一升级至 3.0.0
- 更新所有文件头部版本号和更新日期
- app.json versionCode 更新为 300

### 修复内容
- 修复购物车页面价格显示问题
- 修复商品列表页价格显示问题
- 修复订单相关页面价格显示问题
- 修复商品卡片组件价格显示问题

### 文件变更
```
新增:
- SutWxApp/utils/format.js

已修改:
- SutWxApp/app.js
- SutWxApp/app.json
- SutWxApp/pages/cart/index.js
- SutWxApp/pages/cart/index.wxml
- SutWxApp/pages/category/index.js
- SutWxApp/pages/category/index.wxml
- SutWxApp/pages/order/index.js
- SutWxApp/pages/order/index.wxml
- SutWxApp/pages/order/detail.js
- SutWxApp/pages/order/detail.wxml
- SutWxApp/pages/order/confirm.js
- SutWxApp/pages/order/confirm.wxml
- SutWxApp/components/product-card/index.wxml
- CHANGELOG.md
```

---

## [2.0.0] - 2026-06-08

### 重大更新

#### 设计风格重构
- 采用 Apple 极简设计风格
- 重新设计全局颜色系统
- 更新字体、间距、圆角、阴影规范
- 添加流畅的过渡动画效果

#### 界面优化
- 首页采用 Apple 风格布局
- 优化商品卡片设计
- 改进购物车页面样式
- 优化用户中心界面

### 新增功能
- 完整的 Apple 风格高保真原型
- 设计系统变量（CSS Variables）
- 统一的过渡动画规范

### 技术更新
- 全局样式 `app.wxss` 重构为设计系统
- 首页样式 `pages/home/index.wxss` 优化
- 购物车样式 `pages/cart/index.wxss` 优化
- 项目规范文档 `openspec/specs/project/spec.md` 更新

### 文件变更
```
已修改:
- README.md
- SutWxApp/app.wxss
- SutWxApp/pages/home/index.wxss
- SutWxApp/pages/cart/index.wxss
- openspec/specs/project/spec.md
- openspec/prototype/prototype.html
```

---

## [1.0.0] - 2025-12-26

### 初始版本

- 项目基础结构搭建
- 核心页面开发
  - 首页
  - 分类页
  - 购物车
  - 订单页
  - 用户中心
- 基础组件开发
- 项目规范文档
- 基础原型设计
---

[Unreleased]: https://github.com/sutchan/SutWxApp/compare/v3.5.19...HEAD
[3.5.19]: https://github.com/sutchan/SutWxApp/compare/v3.5.18...v3.5.19
[3.5.13]: https://github.com/sutchan/SutWxApp/compare/v3.5.12...v3.5.13
