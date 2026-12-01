# Kavo UI 初始化设计记录

- 日期：2026-11-30
- 状态：已批准（v2，含无障碍保证体系）
- 参考草案：`ChatGPT-设计 Agent 原生 UI Kit-20261130-2202.md`
- 实施计划：`docs/superpowers/plans/2026-11-30-kavo-ui-initialization.zh.md`

## 1. 意图与为什么

Kavo 是一套 **Agent-native 的 Production-grade UI System**：组件由人精心设计和维护，页面由 Agent 可靠组合。它要同时解决两件事：

1. 对人类开发者：组件足够成熟、稳定、美观，可直接用于真实 SaaS 业务。
2. 对 Agent：组件有可检索、可理解、可验证的知识，不必每次重新发明 Button、Dialog、Tabs。

差异化不在“再加一个 MCP Server”或“再写一套文档”，而在：

- 组件质量（交互、视觉、无障碍、响应式、工程实现）。
- 组件知识（意图、约束、组合、状态矩阵、反模式）。
- 质量验证（Agent 生成页面后可以检查是否达到 Kavo 标准）。
- 持续进化（组件、知识、示例、测试共享一套定义）。

## 2. 目标与非目标

### 目标

- 建立可长期维护的 pnpm monorepo。
- 建立 DTCG token 三层结构与 Ink & Cobalt 主题。
- 自研 Interaction Runtime，并交付 Button、Field、Input、Tabs、Dialog 五个 beta 组件。
- 建立 Component / Pattern Knowledge Schema v0.1，API 从 TypeScript 源码生成。
- 提供 `kavo` CLI（list/search/inspect/validate --trace）与 `skills/kavo-ui/SKILL.md`。
- 建立 Storybook、Vitest、Playwright、axe、ARIA snapshot 的验证体系。
- 为每个 `must` 无障碍行为建立可追溯测试与证据格式。

### 非目标（本轮）

- 不做 Select、Combobox、DatePicker、DataTable、Checkbox、Switch、RadioGroup、Accordion、Popover、Tooltip、DropdownMenu。
- 不做 MCP Server、Registry 发布、npm 发布、Changesets、独立 docs 站点。
- 不做 `asChild` / 完整 polymorphic API。
- 不做视觉回归 CI 门禁。
- 不做真实设备 / NVDA / TalkBack 自动化。
- 不做多框架版本。

## 3. 方案取舍

### Primitive 策略

- A. 包装 Base UI：快，但公共 API/行为会受上游影响。
- B. 自研 Interaction Runtime + 自研组件：工作量大，但掌握契约、视觉、知识和测试。
- C. 只给协议让 Agent 生成：灵活，但质量和一致性不可保证。

**选择 B。** Base UI / React Aria 仅作为参考实现，不进入运行时依赖。Dialog 是本轮对 Runtime 的压力测试；Select/Combobox 是下一轮是否需要更完整 Kernel 的判定点。

### 样式系统

- A. Tailwind-first：开发快，但组件实现与 Tailwind 版本/配置耦合。
- B. SCSS：预处理能力强，但运行时主题和 CSS 变量更关键。
- C. 原生 CSS + CSS Variables + Cascade Layers：组件可与消费者技术栈解耦。

**选择 C。** Token 是唯一事实来源；Tailwind 只输出可选适配层；不引入 SCSS。

### 分发

组件走 npm 包（后续发布），Patterns/Blocks 走 shadcn 兼容 Registry。本轮所有包 `private: true`，不发布。

### 文档

Storybook 作为组件工作台、状态画廊和视觉/a11y 检查入口。中文战略文档放 `docs/`；组件指南与 API 用英文。

## 4. 设计决策

- 品牌工作名：`kavo`；npm scope `@kavo-ui/*`（styled 组件主入口 `@kavo-ui/react`）；CSS `kavo-` / `--kavo-*`；主题属性 `data-kavo-theme`。2026-12-01 修正：`@kavo` scope 属 kavo-labs，全部包迁移到 `@kavo-ui`，品牌前缀保持 `kavo`。
- React 18.2+/19；TypeScript 6.0.3（typescript-eslint peer `<6.1`）；pnpm 12；Node 26。
- 视觉：Ink & Cobalt。冷调中性色、近黑主操作、钴蓝 focus/link、Geist 字体、8px 控制件、克制阴影。
- 三轴状态矩阵：Appearance / Interaction / Data。每个状态都要有 story 和测试。
- 受控命名统一：`value/defaultValue/onValueChange`、`open/defaultOpen/onOpenChange`。
- 样式契约：`kavo-*` class + `data-state`、`data-disabled`、`data-loading`、`data-invalid`、`data-orientation`、`data-variant`、`data-size`。
- 不使用 `asChild`；Dialog.Trigger/Close 通过 `variant`/`size` 复用 Button 样式。
- 知识 schema 用 Zod 4 作者，生成 Draft 2020-12 JSON Schema；API 由 `react-docgen-typescript` 提取。
- 质量等级：experimental / beta / stable；本轮组件全部 beta，不虚标 stable。

## 5. 无障碍保证策略

“满足 a11y”不是“axe 通过”。本项目的保证是：

1. 每个 `must` 行为在 manifest 中有来源、等级、testIds。
2. `kavo validate --trace` 能证明 testIds 在声明的测试文件中存在。
3. 真实浏览器键盘/焦点/ARIA 测试通过。
4. 每个 canonical story 在 light/dark 下 axe 组件相关规则零 violation。
5. ARIA snapshot 稳定。
6. RTL、forced-colors、reduced-motion、320px reflow 通过。
7. stable 之前必须有 VoiceOver + Safari 的 `pass` 证据。
8. 已知限制写入文档，不把自动化通过冒充 WCAG 认证。

## 6. 约束

- 只支持现代 evergreen 浏览器（OKLCH、CSS Layers、`inert`、CSS Nesting）。
- 组件不强制安装 Geist；消费者可替换 `--kavo-font-sans`。
- Portal 主题继承依赖全局主题作用域；子树主题 + Portal 的限制先文档化。
- 本地 macOS，CI Ubuntu；视觉回归仅本地。
- 本轮不推送、不发布。

## 7. 留给实现者的空间

- 具体 token 数值可在对比度约束内微调。
- 组件 CSS 的组织方式、测试工具函数、Storybook 文档排版可自行决定。
- 只要公共 API、schema 字段、data-* 契约、a11y 门槛和验收命令不变，内部实现可以调整。
