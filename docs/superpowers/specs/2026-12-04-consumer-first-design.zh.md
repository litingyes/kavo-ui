# Wave 8 — Consumer First 设计记录

- 日期：2026-12-04
- 状态：已批准
- 前置：Wave 0–7 完成；44 组件 beta、2 pattern experimental；`kavo validate --trace` 与
  `kavo parity --strict` 全绿
- 实施计划：[`docs/superpowers/plans/2026-12-04-consumer-first.zh.md`](../plans/2026-12-04-consumer-first.zh.md)

## 1. 意图与为什么

Kavo 的命题有三句：组件可信、知识可检索、Agent 能可靠组合。前两句在仓库内有大量自动证据，
第三句还没有任何任务级证据；系统也从未被仓库之外的代码消费过。

这一步要回答三个问题：

1. 打包后的真实产物能否在干净项目里安装、构建、SSR？
2. 消费端的 CLI（`list/search/inspect/parity`）是否可用？哪里会误导 agent？
3. 在同一个应用、同一组任务下，“有 Kavo 知识”与“只有包和类型”相比，agent 的产出是否更好？
   摩擦在哪里？

只有拿到这三点，后面的发布、MCP、pattern 广度、stable 排序才有依据。

## 2. 现状证据

已核对：

- `pnpm kavo validate --trace`、`pnpm kavo parity --strict` 通过；44 组件 beta、2 pattern
  experimental；613 Vitest、2304 Playwright、163 axe、30 ARIA snapshot。
- 没有 `examples/` 或任何外部消费方；所有包 `private: true`；没有 SSR、React 18、tarball
  安装证据。

已实测复现：

- `@kavo-ui/knowledge` 的 `exports["."]` 指向 `./src/index.ts`，但 `files` 只有 `dist` 与
  `schema`。安装打包后的 CLI 直接报 `ERR_MODULE_NOT_FOUND .../knowledge/src/index.ts`。
- `exports["./parity.json"]` 指向 `./parity/base-ui.json`，该文件不在 tarball 中；
  `kavo parity` 在消费端失败。
- `pnpm pack` 后的 manifest 保留 `private: true`；本轮不发布，登记为 v0.2 阻塞项。
- 反向验证：打包后的 `@kavo-ui/react` + `tokens` 可在独立项目安装并 SSR，React 19 与 18.3
  均通过；pnpm 12 可用 `pnpm-workspace.yaml` 的 `overrides` 把 `file:` tarball 解析为传递
  依赖。

## 3. 备选与取舍

### A. 消费优先：tarball 验证 + 独立应用 + Agent 实测（选择）

- 内容：静态 tarball 契约 → 两个页面的独立应用 → 4 任务 × 2 条件的 agent 实测 → 摩擦清单 →
  Wave 9 排序。
- 优点：直接验证唯一没有证据的核心命题；打包缺陷会先于发布暴露；结果可重跑。
- 代价：要维护一个示例应用；基准样本小，只能作方向性结论。

### B. 发布就绪 v0.2：changesets、去 private、发布配置、npm org

- 优点：让包真正可安装。
- 不选的原因：在没有消费证据时发布，打包/API/文档缺陷会以真实用户为代价暴露。本波只做 B 的
  打包与安装验证部分，公开发布留到下一波。

### C. Stable 核心组件：人工 VoiceOver + 打磨

- 优点：可信度叙事最强。
- 不选的原因：人工证据有成本，且组件组合方式在消费端暴露问题后要返工；先消费、后 stable。

### D. 页面模式广度：Settings Form、CRUD、Onboarding、Command palette、DatePicker

- 优点：直接扩页面能力。
- 不选的原因：还不知道 agent 在真实任务里缺什么；先测量，避免继续堆“孤立组件”。

### E. Agent 接口：MCP、`kavo init`、项目级 validate、registry

- 优点：最贴“Agent-native”定位。
- 不选的原因：依赖发布与消费路径；先把消费端的 CLI/知识摩擦测出来，MCP 才知道该暴露什么。

## 4. 决策

选择 A。B 的打包/安装验证并入本波；C、D、E 等本波报告出来后再排序。本波不新增组件、不发布、
不升 stable。

## 5. 目标与非目标

**目标**

- `@kavo-ui/knowledge` 有真实运行时入口，打包后的 CLI 在消费端可用。
- 独立应用只从 tarball 安装，构建、SSR、React 18、浏览器验证通过。
- 4 个任务 × 2 条件共 8 次 agent 运行，产出结果、盲评与摩擦清单。
- 更新 roadmap，给出 Wave 9 候选排序。

**非目标**

- npm 发布、MCP/registry、项目级 validate、stable 人工证据、docs 站点、Vue、视觉重做。

## 6. 约束

- Node 26、pnpm 12.23.0、TS 6.0.3。
- 不改 React 组件公共 API / parts / `data-kavo-*` 契约；不改 token。
- 所有包保持 `private: true`。
- 示例不在根 workspace；只从 `.artifacts/pack/*.tgz` 安装。
- 现有门禁保持绿；生成物不入库。

## 7. 成功指标

- 6 个包的 tarball 契约 0 error；CLI 消费态 `list/inspect/search/parity` 可用，`validate` 有
  明确边界提示。
- 示例 `typecheck/test/build/ssr` + React 18 通过；consumer Playwright light/dark axe 0
  violation、320px 无溢出。
- 8 次运行全部有记录；报告含通过率、复用/样式信号、盲评分、≥3 条摩擦项、Wave 9 排序。
- 全部门禁复跑绿。

## 8. 风险

- tsup dts 失败 → 改用 `tsc` 声明构建。
- 嵌套 workspace 或 tarball 传递依赖解析差异 → 示例列出全部 6 个 `file:` 依赖作为回退。
- React 18 类型冲突 → 匹配 `@types/react@18`；若存在 19-only API，替换而不是收窄 peer range。
- 基准污染 → run 副本隔离 + brief 约束 + 报告声明限制。
- 小样本 → 只作方向性结论，不宣称统计显著。

## 9. 留给实现者的空间

- 示例应用的业务领域、页面信息架构、视觉细节。
- 基准任务的具体验收断言与评分维度。
- 运行脚本的组织方式；只要产物、证据格式和门禁一致即可。
