# Kavo Roadmap

## 当前主线 — App Surfaces（Wave 7）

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

## 后续 Pattern（Wave 7 之后）

Wave 7 已交付 Data Table pattern，CRUD 的前置组件齐备。按真实需求补：

- Settings Form。
- CRUD / User Management（基于 Data Table pattern + Checkbox + Menu）。
- 多步表单 / Onboarding。
- Confirmation pattern 升级为 AlertDialog 的正式 recipe。

## 后续技术波次（候选）

- Command palette（Dialog + Combobox/Listbox + filter）。
- DatePicker / Calendar（原生表格 + 键盘网格）。
- Select/Combobox 多选与 chips、async 过滤（parity 排除项）。
- Menu 顶层 hover、Drawer swipe/snap、Toast priority/limit。
- 现有组件的视觉打磨与可用性观察项（需重拍并重新走查）。

## Agent Interface（Parity 中后期并行）

- MCP Server：`search`、`get_component`、`get_pattern`、`get_recipe`、`get_project_context`、`validate`。
- Skills 打包与安装流程。
- CLI `init`（项目初始化）与项目级 `validate`。
- `knowledge.json` / `parity.json` 的版本与兼容性策略。
- Registry 兼容层：Patterns/Blocks 通过 shadcn 兼容 registry 安装。

## v0.4 — Production Validation

- Visual regression：本地 + CI Linux baseline；Playwright/Storybook。
- 跨浏览器 CI 矩阵扩大；Safari/VoiceOver 人工抽查。
- NVDA + Firefox（Windows）、TalkBack + Android、iOS VoiceOver 真机。
- Agent UI Evaluation Benchmark：20 个真实业务任务，对比使用/不使用 Kavo 的产出质量。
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
