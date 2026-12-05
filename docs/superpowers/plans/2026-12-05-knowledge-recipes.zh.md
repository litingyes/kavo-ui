# Wave 9C — 知识随包发布与组合 recipe 实施计划

- 日期：2026-12-05
- 状态：已完成
- 设计记录：[`docs/superpowers/specs/2026-12-05-knowledge-recipes-design.zh.md`](../specs/2026-12-05-knowledge-recipes-design.zh.md)
- 前置：Wave 9A/9B 完成；44 组件 beta、2 pattern experimental
- 证据：[`docs/benchmarks/2026-12-04-consumer-first.zh.md`](../../benchmarks/2026-12-04-consumer-first.zh.md) §5.9–5.10

结果：guide 与示例源码进入 `knowledge.json`，`kavo inspect` 默认输出 `## Guide` / `## Recipe` 与
代码块；Data Table 明确跨页/页面级选择范围并有四浏览器回归；`select-field`、`dialog-form`、
`table-selection` 三条 recipe 各有 guide、示例、story、browser spec 与 light/dark axe。

最终门禁：636 Vitest / 152 files；Playwright 2400（1997 passed / 403 skipped，0 failed）；
axe 169 零 violation；`pack:verify` 6 包 0 error；consumer typecheck/test/build/SSR、`cli:smoke`
与 `test:consumer` 全绿。

## 目标

让安装后的 `@kavo-ui/knowledge` 自带可读的 guide 与示例，把 Select+Field、Dialog+Form、
Table selection 三条组合方法变成可验证 pattern；不新增组件、不改 React 公共 API、不发布、不升
stable。

## 全局约束

- 不新增依赖、不改 token 值、不改 manifest Zod schema、不改 parity 台账。
- 无障碍属性只从 primitives 契约输出；样式钩子来自契约或 styled 层。
- manifest、guide、story、test 与代码同一提交更新。
- `guide.mdx` 的 Storybook 包装只在 bundle 中剥离；源文件继续服务 Storybook。
- 新 pattern 保持 experimental；不申请 visual review。
- Conventional Commits，一个逻辑一个提交；不推送。

## 任务

### Task 1 — docs 进入 knowledge bundle

**Files:** `packages/knowledge/src/types.ts`、`docs.ts`（新）、`load.ts`、`validate.ts`、
`index.ts`、`test/docs.test.ts`（新）。

- [x] `KnowledgeDocs` / `KnowledgeExample` 类型；entry 增加必填 `docs`。
- [x] `readKnowledgeDocs` 读取 guide 与示例；`stripStorybookGuide` 只删 Storybook import 与
      `<Meta />`，保留代码块内普通 import。
- [x] 组件与 pattern loader 都填充 docs，示例路径使用 manifest 相对路径。
- [x] 校验新增 `docs.guide-empty`、`docs.examples-mismatch`、`docs.example-empty`。
- [x] 测试覆盖全量 docs、button guide 的代码块 import、示例路径/内容、剥离边界。

### Task 2 — `kavo inspect` 输出 guide/recipe 与示例

**Files:** `packages/knowledge/src/render.ts`、`packages/cli/src/commands/inspect.ts`、
`packages/cli/test/cli.test.ts`、`packages/knowledge/test/knowledge.test.ts`。

- [x] 导出 `RENDER_SECTIONS`；新增 `guide`、`examples` 段并默认输出。
- [x] component 用 `## Guide`，pattern 用 `## Recipe`；剥离 guide 自身 H1。
- [x] 示例输出 manifest 相对路径与 ts/tsx 代码块；`renderVerification` 标注 embedded。
- [x] CLI 复用 `RENDER_SECTIONS`，`--section guide,examples` 生效。
- [x] 单测覆盖渲染与 pattern 列表（5 个）。

### Task 3 — Data Table 选择语义

**Files:** `packages/knowledge/patterns/data-table/pattern.json`、`guide.mdx`、
`tests/browser/data-table.spec.ts`。

- [x] 行为描述改为“表头页内选择 + 状态报告总数”。
- [x] 新增 `data-table.selection-persist`：按稳定 id、跨分页/过滤保留。
- [x] guide 增加 “Selection scope”：跨页默认、页面级显式 opt-in。
- [x] 浏览器回归：第 1 页勾选 → 第 2 页全选 → 过滤 → 回第 1 页仍选中；表头清空只影响当前页。

### Task 4 — `select-field` recipe

**Files:** `packages/knowledge/patterns/select-field/*`、
`packages/react/src/components/select/select-field.stories.tsx`、
`tests/browser/select-field.spec.ts`。

- [x] pattern manifest（4 个 must 行为）、guide、示例。
- [x] story `Patterns/SelectField`；Form + Field(required, onChange validate) + Select。
- [x] 浏览器覆盖 label/required、空提交错误与聚焦、选值清错、onFormSubmit 收到值。

### Task 5 — `dialog-form` recipe

**Files:** `packages/knowledge/patterns/dialog-form/*`、
`packages/react/src/components/dialog/dialog-form.stories.tsx`、
`tests/browser/dialog-form.spec.ts`。

- [x] pattern manifest（4 个 must 行为）、guide、示例（受控 open + initialFocusRef + Form）。
- [x] story `Patterns/DialogForm` 与 `DialogFormOpen`。
- [x] 浏览器覆盖打开聚焦首字段、非法提交保留弹窗并聚焦错误、有效提交关闭并报成功、Cancel 不提交。

### Task 6 — `table-selection` recipe

**Files:** `packages/knowledge/patterns/table-selection/*`、
`packages/react/src/components/table/table-selection.stories.tsx`、
`tests/browser/table-selection.spec.ts`。

- [x] pattern manifest（5 个 must 行为）、guide、示例（Table + Checkbox + AlertDialog + Badge）。
- [x] story `Patterns/TableSelection`。
- [x] 浏览器覆盖行名、表头页内选择、无选择禁用、确认批量更新并清空、取消不变。
- [x] 明确批量成功后按钮 disabled，不承诺焦点回到 disabled 控件。

### Task 7 — 证据与文档收口

**Files:** `tests/browser/a11y.spec.ts`、`examples/console/scripts/cli-smoke.ts`、
`skills/kavo-ui/SKILL.md`、`README.md`、`PRODUCT.md`、`apps/storybook/stories/*.mdx`、
`docs/quality/*`、`docs/architecture/knowledge-schema.zh.md`、`docs/roadmap.zh.md`、
`examples/console/README.md`、设计/实施记录。

- [x] 三条 recipe story 进入 light/dark axe。
- [x] consumer `cli:smoke` 断言安装后的 guide/示例/recipe 可读。
- [x] skill 补 `alert-dialog` 与三条 recipe，工作流增加 `--section guide`。
- [x] README/PRODUCT/Storybook/质量文档更新 pattern 数与 trace 计数。
- [x] roadmap 标记 9C 完成；架构文档记录 docs 数据流。
- [x] 新增本设计与实施记录。

## 验收

1. `kavo inspect dialog --section guide,examples` 与 `kavo inspect select-field` 输出正文、recipe
   与代码块；安装后的 tarball 同样成立（consumer smoke）。
2. Data Table 的跨页保留与表头页内清空在四浏览器通过；guide 写清两种选择范围。
3. 三条 recipe 的 story 与 browser spec 存在；所有 `must` 行为可 trace。
4. `kavo validate --trace` 0 missing；`kavo parity --strict` 仍 0 planned/partial。
5. 全部门禁绿：`typecheck`、`check`、`test`、`test:browser`、axe、`pack:verify` 与 consumer 路径。

## 不做

- 9D（npm org、changesets、去 private、per-package README）。
- 9E（stable 的人工 VoiceOver/Safari 证据）。
- 重跑 agent benchmark；修 Combobox/Popover/Drawer 的 modal layer。
- 新增组件、token、manifest schema 字段或 parity 条目。
