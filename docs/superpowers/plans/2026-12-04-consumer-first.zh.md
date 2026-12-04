# Wave 8 — Consumer First 实施计划

- 日期：2026-12-04
- 状态：已完成
- 设计记录：[`docs/superpowers/specs/2026-12-04-consumer-first-design.zh.md`](../specs/2026-12-04-consumer-first-design.zh.md)
- 前置：Wave 0–7 完成；44 组件 beta、2 pattern experimental

结果：6 个包可打包/安装/SSR（React 19 + 18.3）；消费端 CLI 可用；8/8 基准运行通过验收；报告见
[`docs/benchmarks/2026-12-04-consumer-first.zh.md`](../../benchmarks/2026-12-04-consumer-first.zh.md)。

## 目标

用打包后的真实产物（tarball）跑通一个独立消费应用，并让 4 个固定 UI 任务在“有知识 / 只有包”
两种条件下由子 agent 实测，产出下一波优先级的排序依据；不新增组件、不发布 npm、不升 stable。

## 为什么是这一步（探索结论）

已核对：`pnpm kavo validate --trace` 与 `pnpm kavo parity --strict` 均绿；44 组件 beta、2 pattern
experimental；613 Vitest、2304 Playwright、163 axe。仓库内没有 `examples/`，所有包
`private: true`，没有 SSR、React 18、打包后安装的证据。

已实测复现的消费缺陷：

- `@kavo-ui/knowledge` 的 `exports["."]` 指向 `./src/index.ts`，`files` 只有 `dist`/`schema`；
  安装打包后的 CLI 报 `ERR_MODULE_NOT_FOUND .../knowledge/src/index.ts`。
- `exports["./parity.json"]` 指向 `./parity/base-ui.json`，该文件不在 tarball 中；
  `kavo parity` 在消费端失败。
- `pnpm pack` 后的 manifest 保留 `private: true`（本轮不发布，登记为 v0.2 阻塞项）。
- 反向验证成立：打包后的 `@kavo-ui/react` + `tokens` 可在独立项目安装并 SSR，React 19 与 18.3
  都通过；pnpm 12 可用 `pnpm-workspace.yaml` 的 `overrides` 把 `file:` tarball 解析为传递依赖。

优先级结论：

| 方向              | 本轮     | 理由                                                         |
| ----------------- | -------- | ------------------------------------------------------------ |
| 消费 + Agent 实测 | 做       | 唯一没有证据、却支撑整个产品叙事的一环；它会重新排序其他方向 |
| 发布就绪 v0.2     | 部分并入 | 打包/安装验证并入本波；公开发布等消费证据后再做              |
| Stable 核心组件   | 暂缓     | 人工 VoiceOver 成本高；组合方式在消费端暴露问题后证据会返工  |
| 页面模式广度      | 暂缓     | 还不知道 agent 在真实任务里缺什么，先测量再补                |
| MCP / Registry    | 暂缓     | 依赖发布与消费路径；先有 CLI 在消费端可用的证据              |

## 全局约束

- Node 26、pnpm 12.23.0、TS 6.0.3（已钉住）。
- 不新增组件；不改 `@kavo-ui/react` 的公共 props / parts / `data-kavo-*` 契约；不改 token 值。
- 所有包保持 `private: true`；不执行 `npm publish`、不建 npm org、不加 changesets。
- `examples/console` 不加入根 `pnpm-workspace.yaml`；它有自己的 `pnpm-workspace.yaml` 与
  lockfile，只从 `.artifacts/pack/*.tgz` 安装。
- 不提交 `.artifacts/`、`examples/console/node_modules`、示例构建产物。
- 现有门禁保持绿：`pnpm typecheck`、`pnpm check`、`pnpm test`、`pnpm build`、
  `pnpm kavo validate --trace`、`pnpm kavo parity --strict`。
- Conventional Commits，一个逻辑变更一个提交；不推送。

## 公开 API / 数据流变化

- `@kavo-ui/knowledge`：根入口不再导出 build-time 的 `extractApi`（避免把
  `react-docgen-typescript` 带进运行时）；新增 `dist/index.js` + `dist/index.d.ts`；
  `exports["."]` 指向 dist；`exports["./parity.json"]` 指向 `./dist/parity.json`。schema 与
  `knowledge.json` 导出不变。
- `@kavo-ui/cli`：`loadKnowledge()` 增加 `isKavoRepository`；`kavo validate` 在非 Kavo checkout
  中给出明确错误；`list/search/inspect/parity` 在消费端可用。
- 新增根脚本 `pack:verify`、`test:consumer`；新增示例项目与基准目录。
- 无 React 组件 API / knowledge schema / token 变化。

## Review Focus（最可能被真实输入击穿的五类）

1. **只装部分 tarball**（漏 knowledge/core/primitives）：报错必须直指缺失包；
   `check-install.mjs` 在安装后立即验证（Task 2）。
2. **忘导 CSS**：组件结构可用但无样式；consumer Playwright 断言计算样式（按钮背景、表格边框、
   焦点环）来抓（Task 3）。
3. **lockfile 不可移植**：`.artifacts` 路径或版本变化导致新克隆安装失败；CI 从干净 checkout 复跑
   setup，并用 `--frozen-lockfile` 作为判断（Task 7）。
4. **基准污染**：package-only 条件的 agent 读到仓库内 skill/docs；运行目录隔离 + brief 约束 +
   报告声明限制（Task 5/6）。
5. **agent 改 package.json / 装新依赖**：评估脚本用 hash 拒绝并把该次记为失败（Task 5）。

## 目标与非目标

**目标**

- 打包产物可在干净项目安装；CLI 在消费端可用；knowledge 包有真实运行时入口。
- 两个页面的独立应用从 tarball 构建、SSR、浏览器验证全部通过。
- 4 个任务 × 2 条件 = 8 次 agent 运行，产出可复核的结果与摩擦清单。
- 用这份证据给出 Wave 9 候选排序，更新路线图。

**非目标**

- 不发 npm、不做 MCP/registry、不加组件、不升 stable、不做 docs 站点、不做 Vue、不重做视觉。

## 验收（完成定义）

1. `pnpm pack:verify` 退出 0；report 中 6 个包 0 个
   `missing-export-target|missing-bin-target|workspace-protocol`；`private: true` 仅作为
   warning 登记。knowledge tarball 含 `dist/index.js`、`dist/index.d.ts`、
   `dist/knowledge.json`、`dist/parity.json`、`schema/*.json`。
2. 在临时目录只装 packed tarballs：`kavo list`、`kavo inspect dialog --section intent`、
   `kavo search confirmation`、`kavo parity --missing` 全部退出 0；`kavo validate` 输出明确的
   “仅适用于 Kavo 仓库”提示并退出 1。
3. `examples/console` 从 tarball 安装成功；`typecheck`、`test`、`build`、`ssr` 通过；React
   18.3 矩阵同样通过；`check-install` 证明 `@kavo-ui/*` 解析到 tarball 而非 `packages/*`。
4. consumer Playwright：两个页面 light/dark axe 0 violation；320px 无横向溢出；按钮/表格/焦点环
   计算样式符合预期。
5. 4 个验收测试在基线上全部失败（预期）；8 次运行全部有结果记录；报告含 pass rate、复用/样式
   信号、盲评分、≥3 条摩擦项、Wave 9 排序。
6. 全部门禁复跑绿；README/AGENTS/roadmap/gates/skill 与实现一致。

## 任务

### Task 0 — 记录设计与计划（进行中）

**Files:** Create `docs/superpowers/specs/2026-12-04-consumer-first-design.zh.md`、
`docs/superpowers/plans/2026-12-04-consumer-first.zh.md`；Modify `docs/roadmap.zh.md`。

- [x] 写 spec 与本计划。
- [x] `pnpm check` 通过；提交 `docs(next): record consumer-first design and plan`。

### Task 1 — 打包契约门禁 + knowledge 可安装化

**Files:** Create `scripts/verify-packages.ts`、`packages/knowledge/tsup.config.ts`；Modify
`package.json`、`tsconfig.json`（include `scripts/**/*.ts`）、`.gitignore`（`.artifacts/`）、
`packages/knowledge/package.json`、`packages/knowledge/src/index.ts`、
`docs/architecture/overview.zh.md`。

**Interfaces:**

- `pnpm pack:verify` → 打包 `tokens/core/primitives/react/knowledge/cli` 到
  `.artifacts/pack/`，写 `manifest.json` 与 `report.json`；任一 `missing-export-target`、
  `missing-bin-target`、`workspace-protocol`、`missing-files` 时退出 1。
- 检查项：exports/bin 的每个字符串目标在 tarball 内存在；`types` 目标存在；bin 以
  `#!/usr/bin/env node` 开头；packed manifest 无 `workspace:`；`private: true` 记 warning。
- knowledge：`tsx scripts/build.ts && tsup`；tsup entry `src/index.ts`、ESM、dts、
  `external: ['zod']`、`clean: false`、`tsconfig: '../../tsconfig.build.json'`；根入口移除
  `extractApi` 导出。

- [x] 写 verifier；先跑，确认 knowledge 报 `missing-export-target`。
- [x] 改 knowledge；`pnpm knowledge:build`。
- [x] 重跑 `pnpm pack:verify` → 绿。
- [x] 临时目录冒烟：安装 `cli` + `knowledge` tarball，跑 `kavo list` 与 `kavo parity`。
- [x] `pnpm test`、`pnpm kavo validate --trace`、`pnpm kavo parity --strict` 通过；提交
      `feat(packaging): verify tarball contracts and make knowledge installable`。

### Task 2 — 独立消费应用骨架（安装 / 构建 / SSR / React 18）

**Files:** Create `examples/console/{package.json,pnpm-workspace.yaml,tsconfig.json,vite.config.ts,index.html,vitest.config.ts,README.md}`、
`examples/console/scripts/{setup.mjs,check-install.mjs,ssr.mjs}`、
`examples/console/src/{main.tsx,App.tsx,entry-server.tsx,app.css}`、
`examples/console/src/test/setup.ts`。

**Interfaces:**

- 依赖 `@kavo-ui/react@0.1.0`、`@kavo-ui/tokens@0.1.0`；devDeps 含 `@kavo-ui/cli@0.1.0`、
  React 19、Vite、TS、Vitest、Testing Library。
- `pnpm-workspace.yaml`：`packages: []` + `overrides` 覆盖全部 6 个 `@kavo-ui/*` 到
  `file:../../.artifacts/pack/<tarball>`。
- `scripts/setup.mjs`：先 `pnpm --dir ../.. run pack:verify`，读 `manifest.json` 生成 overrides，
  再 `pnpm install --ignore-scripts`；支持 `--no-pack`。
- `scripts/check-install.mjs`：断言每个 `@kavo-ui/*` 的解析路径含 `.artifacts/pack` 或
  `.pnpm/...file+`，且不含 `../../packages/`；`kavo list` 退出 0。
- `entry-server.tsx` 导出 `render(): string`；`ssr.mjs` 断言输出含关键标记。
- `README.md` 是 package-only 条件的唯一消费者文档。

- [x] 写骨架；`pnpm pack:verify && pnpm --dir examples/console run setup`。
- [x] `check-install`、`typecheck`、`build`、`ssr`、`test` 通过。
- [x] React 18 冒烟通过（临时装 18.3 + 匹配 `@types`，之后还原 lockfile）。
- [x] 提交 `feat(examples): add standalone consumer console from packed packages`。

### Task 3 — 两个页面与消费者级浏览器验证

**Files:** Create `examples/console/src/data.ts`、`src/screens/MembersScreen.tsx`、
`src/screens/SettingsScreen.tsx`、`src/components/*`、`src/**/*.test.tsx`；Create
`playwright.consumer.config.ts`、`tests/consumer/console.spec.ts`；Modify 根 `package.json`
（`test:consumer`）、`tsconfig.json`（include `tests/consumer`）。

- [x] 先写失败测试：搜索过滤、角色过滤、分页、删除确认 + Toast、设置表单保存、主题切换。
- [x] 实现页面；测试、`typecheck`、`build` 通过。
- [x] consumer Playwright：Members/Settings light/dark axe 0 violation；按钮背景与表格边框
      非透明；焦点环可见；320px 无溢出；`pnpm test:consumer` 通过。
- [x] 提交 `feat(examples): compose members and settings screens with tests`。

> 注意：角色过滤、批量停用、邀请对话框、设置表单校验不要实现——它们是 Task 5 的 4 个基准任务。

### Task 4 — CLI 消费态冒烟 + Skill 文案修正

**Files:** Modify `packages/cli/src/knowledge.ts`、`packages/cli/src/commands/validate.ts`、
`skills/kavo-ui/SKILL.md`；Create `packages/cli/test/consumer-mode.test.ts`、
`examples/console/scripts/cli-smoke.mjs`；Modify `examples/console/README.md`。

**Interfaces:**

- `loadKnowledge(): LoadedKnowledge` 增加 `isKavoRepository: boolean`；导出纯函数
  `isKavoRepository(root: string)` 供测试。
- `validate` 在 `isKavoRepository === false` 时打印
  “`kavo validate` validates the Kavo repository, not a consuming project.” 并退出 1。
- Skill：消费者命令改为 `pnpm exec kavo ...`；`validate --trace` 标注为仓库维护者命令。

- [x] 写 `consumer-mode` 失败测试。
- [x] 实现 guard 与 skill 修改；`cli-smoke` 通过。
- [x] `pnpm test`、`pnpm kavo validate --trace` 通过；提交
      `feat(cli): guard repository-only validation and align consumer skill`。

### Task 5 — 基准测试骨架（任务、验收测试、运行/评估脚本）

**Files:** Create `docs/benchmarks/tasks/{t1-role-filter,t2-bulk-deactivate,t3-profile-form,t4-invite-member}.md`、
`docs/benchmarks/acceptance/{t1..t4}.test.tsx`、`scripts/bench-prepare.ts`、
`scripts/bench-evaluate.ts`、`examples/console/vitest.bench.config.ts`；Modify `tsconfig.json`。

**Interfaces:**

- `node scripts/bench-prepare.ts --task t1 --condition knowledge --id t1-knowledge`：复制示例源到
  `.artifacts/bench/<id>/`，overrides 写绝对路径，写 `BRIEF.md`，`pnpm install --ignore-scripts`。
- `node scripts/bench-evaluate.ts --id <id> --task <t1..t4>`：hash 校验；复制验收测试；跑
  `vitest run --config vitest.bench.config.ts`；跑 typecheck/build；写结果 JSON 与 `diff.patch`。
- Metrics 字段：`runId, task, condition, typecheck, build, acceptance, packageJsonUnchanged,
  lockfileUnchanged, kavoImports, handRolledControls, rawColors, inlineStyles, rawPx,
  reviewerScore, notes`。
- 任务契约：
  - **T1** Members 增加可访问名 “Role” 的 Select（All/Admin/Editor/Viewer），过滤后回到第 1 页；
    无结果时 Empty + “Clear filters”。
  - **T2** 表头 “Select all members on this page” Checkbox；选择后 “Deactivate selected” 打开
    alertdialog；确认后状态 Badge 变 “Inactive”、Toast 播报人数、清空选择、焦点回触发按钮。
  - **T3** Settings 的 Name/Email 表单：必填、邮箱格式错误用 `role="alert"`；成功后 Toast
    “Profile saved”。
  - **T4** “Invite member” 打开 Dialog，三个字段；校验；成功后关闭 Dialog、新增 “Invited” 行、
    Toast “Invitation sent to <email>”、焦点回触发按钮。

- [x] 写任务契约与验收测试；确认基线全部失败。
- [x] 写 prepare/evaluate；跑通一次 T1。
- [x] 提交 `test(benchmark): add consumer task acceptance harness`。

### Task 6 — 8 次 Agent 运行、盲评与报告

- [x] 4 任务 × 2 条件（knowledge / package），每 run 一个子 agent，单轮、不追问。
- [x] 每次 run 后跑 `bench-evaluate`，再派盲评（只看 diff + acceptance，不给条件）。
- [x] 写报告：通过率、信号均值、盲评分、摩擦清单、Wave 9 排序；更新 roadmap。
- [x] 提交 `feat(benchmark): record consumer agent runs and next-wave ranking`。

### Task 7 — CI、门禁与文档收口

**Files:** Modify `.github/workflows/ci.yml`、`package.json`、`README.md`、`AGENTS.md`、
`docs/roadmap.zh.md`、`docs/quality/gates.zh.md`；可选 `PRODUCT.md`。

- [x] CI 新增 `consumer` job：build → pack:verify → 示例 install/typecheck/build/ssr/cli-smoke →
      React 18 复跑 → Playwright chromium。
- [x] 更新 README、AGENTS、gates、roadmap。
- [x] 全量验收命令通过；提交 `chore(ci): gate consumer install, ssr and react 18` 与
      `docs(roadmap): record consumer-first evidence`。

## 风险与回退

- **knowledge 的 tsup dts 失败**：改用 `tsc -p tsconfig.dts.json`，tsup 只产 ESM。
- **嵌套 workspace 发现异常**：示例自带 `pnpm-workspace.yaml`（`packages: []`）；已在临时目录
  验证最近配置生效。若 CI 串到根 workspace，改为示例内独立 `.npmrc`/`--ignore-workspace`。
- **tarball 传递依赖解析**：已用 pnpm 12 overrides 验证可行；若 CI 版本差异导致失败，改为在示例
  `package.json` 同时列出全部 6 个 `file:` 依赖。
- **React 18 与 19 类型冲突**：矩阵装匹配的 `@types/react@18`；若发现 19-only API，替换它或收窄
  peer range（后者需要用户确认）。
- **基准污染**：run 副本在 `.artifacts/bench`，brief 禁止读仓库；报告声明“无法硬隔离”的限制。
- **lockfile 跨机器不稳定**：`pnpm pack` 已验证同机确定；CI 若 `--frozen-lockfile` 失败，改普通
  install，并把“pack 确定性”列为后续项。
- **CI 超时**：consumer job 独立、chromium-only、复用 pnpm store 缓存。

## 假设

- 本机与 CI 可访问 npm registry 安装示例的 React/Vite 依赖；`@kavo-ui/*` 只从本地 tarball 安装。
- 示例提交 lockfile；setup 前必须先生成 `.artifacts/pack`（setup 会自动做）。
- 基准只比较 knowledge 与 package 两种条件，不构建无 Kavo 对照组；结论按方向性使用。
- 本波不处理 npm 发布、MCP、registry、项目级 validate、stable 人工证据。
