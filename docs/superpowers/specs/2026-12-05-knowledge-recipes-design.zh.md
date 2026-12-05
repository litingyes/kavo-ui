# Wave 9C — 知识随包发布与组合 recipe 设计记录

- 日期：2026-12-05
- 状态：已完成
- 前置：Wave 9A/9B 完成；44 组件 beta、2 pattern experimental；`kavo validate --trace` 与
  `kavo parity --strict` 全绿
- 实施计划：[`docs/superpowers/plans/2026-12-05-knowledge-recipes.zh.md`](../plans/2026-12-05-knowledge-recipes.zh.md)
- 证据：[`docs/benchmarks/2026-12-04-consumer-first.zh.md`](../../benchmarks/2026-12-04-consumer-first.zh.md) §5.9–5.10

## 1. 意图与为什么

Wave 8 的消费端实测把知识问题排到了产品缺陷之后：agent 能完成 8/8 任务，但只有装包条件时读不到
guide 与示例，只能从 `dist` 类型和 bundle 反推 anatomy；同时 Data Table 的“表头选当前页 / 选择
跨页保留”被读成自相矛盾。9A/9B 修好了“照做也会坏”，9C 回答剩下的一半：

1. **安装后的知识必须是完整的。** `kavo inspect` 不能只给 intent/API，还要给组合方法与可复制的
   示例源码。
2. **组合知识必须可执行。** Select+Field、Dialog+Form、Table selection 不是更多组件，而是有
   story、浏览器回归和明确约束的 recipe。
3. **范围冲突必须写清。** 跨页选择与页面级批量操作是产品选择，不是 pattern 可以含糊过去的实现
   细节。

## 2. 现状证据

已核对代码与产物：

- `packages/knowledge/src/load.ts` 只把 guide/examples 解析为仓库相对路径；
  `knowledge.json` 没有正文，`packages/knowledge/package.json` 的 `files` 只有 `dist`/`schema`。
- `renderEntryMarkdown` 只有 8 个 section，`kavo inspect` 的 guide 仅输出路径。
- `patterns/data-table/pattern.json` 的 selection 描述与“never claim to select filtered-off rows”
  在 T2“只作用于当前页”的契约下会冲突；示例实现实际是跨页保留。
- Dialog 的 `Form` story 只是布局，不含 `Form`/校验；Select 没有独立的 Field recipe story；Table
  只有静态 `Selected` story，没有批量操作 recipe。
- Wave 8 报告 5.11 还记录 skill 索引缺 `alert-dialog`。

## 3. 备选与取舍

### A. 随包复制 `guide.mdx` / `examples/` 文件

- 优点：tarball 里能直接看到文件。
- 不选的原因：bundle 里的路径仍是仓库相对路径；消费端要自行解析包根、处理 MDX 包装，且
  `inspect --json` 拿不到正文。复制与生成两份内容也会漂移。

### B. 把 guide/示例嵌入 `knowledge.json`（选择）

- 优点：单一事实来源；构建期读取源文件、去 Storybook 包装；CLI、`--json`、未来 MCP 都读同一份；
  不依赖安装布局。
- 代价：bundle 增大约 70KB；需要 MDX 包装剥离与 docs 校验。

### C. 新 knowledge 类型 `recipe`

- 优点：语义最准确。
- 不选的原因：pattern 已经承载“做事的方法”，confirmation 就是组合 recipe；新增类型会扩散
  schema、CLI、validate 与 MCP 的改动面，收益不抵成本。

### D. 只补 guide 文案，不建 pattern

- 优点：成本最低。
- 不选的原因：没有 story 与浏览器证据，agent 仍无法确认“照做是否正确”；9C 的价值在于把 recipe
  变成可验证资产。

### E. Data Table 默认改成页面级选择

- 优点：贴近 T2 的任务契约。
- 不选的原因：示例与多数批量操作需要跨页保留；把默认改成页面级会破坏现有 story 与用户预期。
  选择“跨页默认 + 页面级显式 opt-in”，并在 guide/UI 说明范围。

## 4. 决策

### 4.1 docs 进入 bundle

- `ComponentEntry` / `PatternEntry` 新增必填 `docs`：

  ```ts
  interface KnowledgeDocs {
    guide: string; // Storybook import 与 <Meta /> 已移除
    examples: { path: string; code: string }[]; // path 为 manifest 相对路径
  }
  ```

- `packages/knowledge/src/docs.ts` 负责读取与剥离。只删除 `@storybook/addon-docs/blocks` 的 import
  与单行 `<Meta … />`；代码块里的普通 import 必须保留（`button/guide.mdx` 有真实反例）。
- 文件缺失返回空内容，由 `kavo validate` 报 `docs.guide-empty` / `docs.example-empty`；构建失败
  而不是静默发布空文档。
- `schemaVersion` 保持 `0.1.0`：`docs` 是 additive 字段，版本与兼容策略属于 9D。

### 4.2 `kavo inspect` 输出 guide/recipe 与示例

- `RENDER_SECTIONS` 成为唯一 section 列表：`intent, anatomy, api, behavior, states,
  accessibility, design, guide, examples, verification`；默认全部输出。
- component 的 guide 标题为 `## Guide`，pattern 为 `## Recipe`；正文剥离自身 H1，避免与 entry
  header 重复。
- 示例按 manifest 相对路径输出 `###` 标题与 ts/tsx 代码块；`--section guide,examples` 可聚焦。
- `renderVerification` 的 guide 行标注 embedded。

### 4.3 Data Table 选择范围

- 默认跨页：selection 是按稳定 id 的集合，跨分页/过滤/排序保留；状态输出报告总数。
- 表头是页面级：只选择/清空可见页，反映该页的 checked/indeterminate；不会静默清掉其他页。
- 页面级批量操作是显式选择：分页/过滤变化时清空选择，并在 UI 与 guide 说明范围。
- 新增 `data-table.selection-persist` 行为与浏览器回归；guide 增加 “Selection scope” 一节。

### 4.4 三条 recipe

新增三个 experimental pattern，复用现有组件，不新增运行时 API：

| pattern           | 组合                                            | 关键行为                                                             |
| ----------------- | ----------------------------------------------- | -------------------------------------------------------------------- |
| `select-field`    | Form + Field + Select + Field.Error             | label/required、空提交错误与聚焦、FormData/onFormSubmit、选值清错    |
| `dialog-form`     | Dialog + Form + Field + Input + Dialog.Footer   | 打开聚焦首字段、非法提交保留弹窗、成功提交关闭、Cancel/Escape 不提交 |
| `table-selection` | Table + Checkbox + Button + AlertDialog + Badge | 行名、表头页内选择、无选择禁用、确认批量更新、取消不变               |

每个 pattern 都有：guide（`Patterns/<Name>/Guide`）、示例源码、独立 `Patterns/<Name>` story、
browser spec；`must` 行为全部可 trace。三条 recipe 的 story 进入 light/dark axe 扫描。

## 5. 目标与非目标

**目标**

- 安装 tarball 后 `kavo inspect` 能读到 guide/recipe 与示例代码。
- Data Table 的选择范围不再矛盾，并有跨页浏览器回归。
- 三条 recipe 有 guide、示例、story、四浏览器回归与 axe。
- 现有组件、token、parity、manifest schema 不变；全部门禁绿。

**非目标**

- 不发 npm、不加 changesets、不去 private（9D）。
- 不做人工 VoiceOver/stable（9E）。
- 不重跑 agent benchmark。
- 不新增组件、token、manifest schema 字段或 parity 条目。
- 不修 Combobox/Popover/Drawer 的 modal layer 问题。

## 6. 公开接口 / 数据流变化

- `@kavo-ui/knowledge`：bundle entry 新增 `docs`；新增 `KnowledgeDocs`、`KnowledgeExample`、
  `RENDER_SECTIONS`、`stripStorybookGuide` 导出；`renderEntryMarkdown` 新增 `guide`/`examples`。
- `@kavo-ui/cli`：`kavo inspect` 默认包含 guide/examples，section 名与 knowledge 共用一份常量。
- React/tokens/parity 无变化。

```text
guide.mdx + examples/*.tsx
  → load（去 Storybook 包装）
  → knowledge.json.docs
  → kavo inspect --section guide,examples / --json
```

## 7. 风险与限制

- bundle 增大（knowledge.json 约 548KB → 620KB）；tarball 仍可接受，`pack` 冒烟已验证。
- MDX 剥离是行级规则；代码块中的普通 import 有测试保护，但未来引入其他 MDX 组件时需要扩展规则。
- `docs` 是必填字段；旧 bundle 不在本波兼容范围，9D 统一版本策略。
- 跨页选择是文档默认，不是运行时强制；页面级操作需要调用方自己清空选择。
- 批量操作成功后按钮会 disabled，焦点无法回到 disabled 控件；guide 明确要求用状态输出宣告结果，
  不承诺还焦点到批量按钮。
- 新 pattern 保持 experimental，不申请视觉走查，不升 stable。

## 8. 结果

- 44 组件 + 5 pattern 全部通过 `kavo validate --trace`；313 个行为、243 个 `must`、0 missing。
- `kavo inspect dialog --section guide,examples` 与 `kavo inspect select-field` 在仓库内和安装后的
  tarball 中都输出正文与代码块；consumer `cli:smoke` 覆盖。
- Data Table 的 `data-table.selection-persist` 在四浏览器通过；三条 recipe 的 browser spec 与
  light/dark axe 全部通过。
- 636 个 Vitest、152 个文件；knowledge/CLI/docs 测试覆盖剥离规则与 bundle docs。
- 四浏览器 Playwright 2400 个用例：1997 passed / 403 skipped（本地视觉基线），0 failed；
  axe 169 个扫描零 violation。
- `pnpm pack:verify` 6 个包 0 error；consumer `check:install`、`cli:smoke`、typecheck、test、build、
  SSR 与 `test:consumer` 全绿。
