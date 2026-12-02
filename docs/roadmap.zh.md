# Kavo Roadmap

## 当前主线 — Base UI Parity Program

目标：在组件场景上覆盖 Base UI 的 **37 个组件 + 4 个工具**，同时保持 Kavo 的契约层、原生优先与
无 `asChild`/`render` prop 的 API。完整台账见 `packages/knowledge/parity/base-ui.json`，设计记录见
[`docs/parity/base-ui.zh.md`](./parity/base-ui.zh.md)。

| Wave | 内容                                                                                                                    | 状态   |
| ---- | ----------------------------------------------------------------------------------------------------------------------- | ------ |
| 0    | Parity 台账/schema/CLI/Storybook/文档 + DirectionProvider                                                               | 已完成 |
| 1    | Field/Form/Fieldset + Checkbox/CheckboxGroup/Switch/RadioGroup/Toggle/ToggleGroup                                       | 已完成 |
| 2    | Collapsible/Accordion/Separator/Avatar/Progress/Meter/Toolbar/AlertDialog + Button/Input/Tabs/Dialog 对齐               | 已完成 |
| 3    | NumberField/OTPField/Slider/ScrollArea                                                                                  | 已完成 |
| 4    | positioner/popup/hover kernel + Popover/Tooltip/PreviewCard                                                             | 已完成 |
| 5    | Menu/ContextMenu/Menubar/Select/Combobox/Autocomplete/NavigationMenu（单值/过滤基线；多选、子菜单、异步等见台账排除项） | 已完成 |
| 6    | Toast/Drawer（基础队列/侧滑面板；swipe/snap/dedupe 等见台账排除项）+ 终局审计                                           | 已完成 |

验收：`pnpm kavo parity --strict` 为 0 planned / 0 partial；`pnpm kavo validate --trace` 全绿；所有组件
保持 beta/experimental。`covered` 表示**范围内** parts/scenarios 已覆盖；被有意排除的 parts/scenarios
逐条记录在 `excludedParts` / `excludedScenarios`，不静默略过。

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

## 后续 Pattern（Parity Program 之后）

Parity 组件是 Pattern 的前置条件。组件波次完成后按真实需求补：

- Settings Form。
- CRUD / User Management（依赖 DataTable、Checkbox、Menu）。
- 多步表单 / Onboarding。
- Confirmation pattern 升级为 AlertDialog 的正式 recipe。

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
