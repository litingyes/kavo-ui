# Kavo Roadmap

## 当前主线 — Consumer Friction + v0.2（Wave 9）

Wave 8 已完成：6 个包可打包、可校验、可从 tarball 安装；`examples/console` 在 React 19/18.3
下 typecheck、构建、SSR 通过；消费端 CLI 的 `list/inspect/search/parity` 可用；4 任务 × 2 条件
的 8 次 agent 运行全部通过验收。盲评 knowledge 4.25 / package 3.75，compositionFit 4.5 / 3.25。
但真正的阻塞不是知识，而是产品级组合缺陷：Select 在模态 Dialog 内不可用、`Field.Root required`
污染 label、`Form` 不关原生校验、AlertDialog 缺布局部件、Select 不接 Field。报告见
[`docs/benchmarks/2026-12-04-consumer-first.zh.md`](./benchmarks/2026-12-04-consumer-first.zh.md)。

Wave 9 的顺序由证据决定：先修 P0/P1，再把 guide/recipe 随 knowledge 发布，最后发布 v0.2；
stable 作为并行人工线。

Wave 9A/9B 已完成（2026-12-05）：Select 在模态 Dialog 内注册 layer 并落在模态 z 带，关闭还焦点；
`Field.Root required` 的星号改为 CSS 生成，label 文本保持干净；`Form` 在 `onFormSubmit` 时默认
`noValidate`；AlertDialog 补齐 `Header`/`Footer`/`size`；Select 接入 Field/Form（control id、
ARIA、validate 读值、FormData 提交、change 同步）。设计记录见
[`docs/superpowers/specs/2026-12-05-composition-blockers-design.zh.md`](./superpowers/specs/2026-12-05-composition-blockers-design.zh.md)，
实施计划见
[`docs/superpowers/plans/2026-12-05-composition-blockers.zh.md`](./superpowers/plans/2026-12-05-composition-blockers.zh.md)。

Wave 9C 已完成（2026-12-05）：`knowledge.json` 内嵌去 Storybook 包装的 guide 与示例源码，
`kavo inspect` 默认输出 `## Guide` / `## Recipe` 与代码块，安装 tarball 后即可读取；Data Table
明确“表头只作用于当前页、行选择跨页保留”的范围，并补跨页回归；新增 `select-field`、
`dialog-form`、`table-selection` 三个 experimental recipe，各自带 guide、示例、`Patterns/*` story
和四个浏览器项目的回归。设计记录见
[`docs/superpowers/specs/2026-12-05-knowledge-recipes-design.zh.md`](./superpowers/specs/2026-12-05-knowledge-recipes-design.zh.md)，
实施计划见
[`docs/superpowers/plans/2026-12-05-knowledge-recipes.zh.md`](./superpowers/plans/2026-12-05-knowledge-recipes.zh.md)。

| 交付 | 内容                                                                                                                                          | 状态   |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| 9A   | P0 组合缺陷：Select 在 Dialog 内的 layer/焦点/Escape；Field required 的 label；Form 原生校验；AlertDialog Header/Footer/size                  | 已完成 |
| 9B   | P1：Select.Trigger 接 Field、Select 关闭后焦点恢复、`FormValues` 类型导出、Dialog 关闭时序文档                                                | 已完成 |
| 9C   | guide/示例随 knowledge 发布；`kavo inspect` 输出 guide/recipe；修正 Data Table 选择语义；补 Select+Field、Dialog+Form、Table selection recipe | 已完成 |
| 9D   | v0.2 发布就绪：npm org、changesets、去 private、publishConfig、per-package README、发布后冒烟                                                 | 待开始 |
| 9E   | Stable 核心 8–10 组件的人工 VoiceOver/Safari 证据（并行，需人工）                                                                             | 待开始 |

验收：每条 P0 有真实浏览器回归（含 listbox 可见、可点、Escape 只关 listbox）；guide/示例随包可用；
`pnpm pack:verify` 与发布冒烟通过；核心组件的 stable 证据记录完整。

## Wave 历史

### Wave 8 — Consumer First（已完成）

Wave 0–7 把组件与知识做齐了，但系统还没有被仓库之外的代码消费过。Wave 8 证明三件事：打包后的
产物能在独立项目安装并构建；消费端 CLI 可用；有 Kavo 知识时 agent 的产出更好。

| 交付 | 内容                                                                                | 状态   |
| ---- | ----------------------------------------------------------------------------------- | ------ |
| 8A   | tarball 契约门禁 + `@kavo-ui/knowledge` 运行时入口 + 消费端 CLI 冒烟                | 已完成 |
| 8B   | `examples/console`：tarball 安装、两页组合、SSR、React 18 矩阵、consumer Playwright | 已完成 |
| 8C   | 4 任务 × 2 条件 agent 实测、盲评、摩擦清单                                          | 已完成 |
| 8D   | Wave 9 排序与路线图收口                                                             | 已完成 |

验收：`pnpm pack:verify`、`pnpm test:consumer`、示例 `typecheck/test/build/ssr` 全绿；8/8 运行
通过隐藏验收；设计记录与计划见
[`docs/superpowers/specs/2026-12-04-consumer-first-design.zh.md`](./superpowers/specs/2026-12-04-consumer-first-design.zh.md)
与 [`docs/superpowers/plans/2026-12-04-consumer-first.zh.md`](./superpowers/plans/2026-12-04-consumer-first.zh.md)。

### Wave 7 — App Surfaces（已完成）

Base UI Parity 已闭环（Wave 0–6）。Parity 解决的是交互原语；真实页面还需要卡片、状态标签、
加载占位、空态、表格、分页和面包屑。Wave 7 补齐这一层，并先完成证据收口。

| Wave | 内容                                                                                                                   | 状态   |
| ---- | ---------------------------------------------------------------------------------------------------------------------- | ------ |
| 0    | Parity 台账/schema/CLI/Storybook/文档 + DirectionProvider                                                              | 已完成 |
| 1    | Field/Form/Fieldset + Checkbox/CheckboxGroup/Switch/RadioGroup/Toggle/ToggleGroup                                      | 已完成 |
| 2    | Collapsible/Accordion/Separator/Avatar/Progress/Meter/Toolbar/AlertDialog + Button/Input/Tabs/Dialog 对齐              | 已完成 |
| 3    | NumberField/OTPField/Slider/ScrollArea                                                                                 | 已完成 |
| 4    | positioner/popup/hover kernel + Popover/Tooltip/PreviewCard                                                            | 已完成 |
| 5    | Menu/ContextMenu/Menubar/Select/Combobox/Autocomplete/NavigationMenu（单值/过滤/子菜单基线；多选、异步等见台账排除项） | 已完成 |
| 6    | Toast/Drawer（队列 update/promise/dedupe/pause、侧滑面板；swipe/snap 等见台账排除项）+ 终局审计                        | 已完成 |
| 7    | Card/Badge/Skeleton/Empty/Table/Pagination/Breadcrumb + Data Table pattern + 证据收口                                  | 已完成 |

验收：`pnpm kavo parity --strict` 为 0 planned / 0 partial；`pnpm kavo validate --trace` 全绿；
44 个组件全部 beta，2 个 pattern experimental；stable 仍需人工 VoiceOver 证据。`covered` 表示
**范围内** parts/scenarios 已覆盖；被有意排除的 parts/scenarios 逐条记录在
`excludedParts` / `excludedScenarios`，不静默略过；Base UI 之外的新组件登记在
`extensions`，不计入 parity 覆盖数。

## v0.1 — 已完成（Pilot Slice）

已交付：

- pnpm monorepo、TypeScript、Vitest、Playwright、CI。
- DTCG token 三层 + Ink & Cobalt light/dark。
- Interaction Runtime：state/events/refs/id/focus/layer/portal/presence/roving focus。
- Button、Field、Input、Tabs、Dialog primitives + styled UI。
- Knowledge Schema v0.1、5 个 component manifest、confirmation pattern。
- API 从 TypeScript 源码生成，`knowledge.json` 供 CLI/Storybook 消费。
- CLI：list/search/inspect/validate --trace。
- Storybook 组件工作台、英文组件指南、中文战略文档。
- 质量门槛：beta；stable 需要人工 VoiceOver 证据。
- 验证：198 Vitest、230 Playwright（四项目）、31 个 axe 扫描、3 个 ARIA snapshot、46 个 must 行为 0 missing。

## 后续 Pattern（Wave 9 之后）

Wave 8 证明 agent 能组合现有组件；缺的是 Select+Field、Dialog+Form、Table selection 这类
recipe，而不是更多组件。9C 已把这三条 recipe 沉淀进 knowledge；下一步按真实需求评估：

- Settings Form。
- CRUD / User Management（基于 Data Table pattern + Checkbox + Menu）。
- 多步表单 / Onboarding。
- Command palette。
- DatePicker / Calendar。

## 后续技术波次（候选）

- Select/Combobox 多选与 chips、async 过滤（parity 排除项）。
- Menu 顶层 hover、Drawer swipe/snap、Toast priority/limit。
- 现有组件的视觉打磨与可用性观察项（需重拍并重新走查）。

## Agent Interface（v0.2 之后）

- MCP Server：`search`、`get_component`、`get_pattern`、`get_recipe`、`get_project_context`、`validate`。
- 前提：v0.2 发布、项目级 `validate` 语义确定、recipe 已随 knowledge 发布。
- Skills 打包与安装流程。
- CLI `init`（项目初始化）与项目级 `validate`。
- `knowledge.json` / `parity.json` 的版本与兼容性策略。
- Registry 兼容层：Patterns/Blocks 通过 shadcn 兼容 registry 安装。

## v0.4 — Production Validation

- Visual regression：本地 + CI Linux baseline；Playwright/Storybook。
- 跨浏览器 CI 矩阵扩大；Safari/VoiceOver 人工抽查。
- NVDA + Firefox（Windows）、TalkBack + Android、iOS VoiceOver 真机。
- Agent UI Evaluation Benchmark：Wave 8 已跑 4 任务 pilot；v0.4 扩到 20 个真实业务任务。
- 组件健康度面板：registry/status/evidence 可视化。

## 长期方向

- 从 Base UI/React Aria 参考实现逐步转向自研 interaction kernel；保持公共 API 稳定。
- 多框架：架构已就绪（框架无关契约层），Vue 绑定在有真实使用者后再落地，见
  [`docs/architecture/framework-strategy.zh.md`](./architecture/framework-strategy.zh.md)。
- 主题/品牌定制基于 token，不无限增加组件变体。

## 原则

- 先质量，后数量。
- 先契约，后抽象。
- 先证据，后 stable。
- Agent Context 是核心产品能力，不是文档附属品。
