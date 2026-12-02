# Kavo UI

**An Agent-native Design System.** Beautifully crafted components. Structured design knowledge. Reliable AI-generated interfaces.

Kavo 是一套面向 AI 时代的 UI 基础设施：组件由人精心设计和维护，页面由 Agent 可靠组合。

> 当前状态：**Base UI Parity Program 进行中（Wave 0–3 已完成）**。37 个组件与 4 个工具中已覆盖
> 24 个组件；Wave 4 将继续浮层与 positioner/popup/hover 内核。覆盖台账见
> [`packages/knowledge/parity/base-ui.json`](packages/knowledge/parity/base-ui.json)。

## 四层模型

| 层              | 内容                                                         | 包                                     |
| --------------- | ------------------------------------------------------------ | -------------------------------------- |
| Runtime         | 框架无关 DOM 内核 + 无障碍契约（角色、ARIA、键盘、`data-*`） | `@kavo-ui/core`、`@kavo-ui/primitives` |
| Design System   | React 绑定（`/unstyled`）、Ink & Cobalt 视觉、组件、主题     | `@kavo-ui/tokens`、`@kavo-ui/react`    |
| Knowledge       | Component/Pattern Schema、manifest、API、验证                | `@kavo-ui/knowledge`                   |
| Agent Interface | CLI、Skill、AGENTS.md；MCP 未来消费者                        | `@kavo-ui/cli`、`skills/kavo-ui`       |

`@kavo-ui/primitives` 不含 React，也不产出元素：它是可访问性契约的唯一来源。渲染由
`@kavo-ui/react`（`/unstyled` 子路径）或未来的 Vue 绑定完成。决策记录见
[`docs/architecture/framework-strategy.zh.md`](docs/architecture/framework-strategy.zh.md)。

## 快速开始（仓库内）

```bash
pnpm install
pnpm tokens:build
pnpm storybook          # http://127.0.0.1:6006
pnpm check              # Oxlint + Oxfmt + landmines
pnpm test               # Vitest
pnpm build-storybook:test
pnpm test:browser       # Playwright（CI 用静态 Storybook）
# 或一条命令：pnpm test:browser:ci
```

CLI：

```bash
pnpm kavo list
pnpm kavo inspect dialog
pnpm kavo search "confirmation"
pnpm kavo validate --trace
pnpm kavo parity
pnpm kavo parity --missing
```

## 验证状态（Wave 0–3）

| 项               | 结果                                                                                                                                  |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| TypeScript       | `tsc --noEmit` 通过                                                                                                                   |
| Vite+ `vp check` | Oxlint + Oxfmt + landmines 通过                                                                                                       |
| Vitest           | 386 tests / 83 files                                                                                                                  |
| Playwright       | 708 tests：678 passed / 30 skipped（Chromium、Firefox、WebKit、mobile-webkit）                                                        |
| axe              | 87 个组件级扫描（light/dark）零 violation                                                                                             |
| ARIA snapshot    | 16 个场景：Dialog、Tabs、Field、Form、选择控件、Collapsible、Accordion、Toolbar、AlertDialog、Progress、Slider、NumberField、OTPField |
| Knowledge trace  | 21 components + 1 pattern；115 个 must 行为，0 missing                                                                                |
| Token            | 200 tokens，含 light/dark 对比度测试                                                                                                  |
| Base UI parity   | 20 covered / 1 partial / 16 planned；`pnpm kavo parity`                                                                               |

人工 VoiceOver/Safari 证据尚未记录，因此组件保持 **beta**，不标 stable。Parity 组件按台账逐波推进，
每个组件在波次门禁前保持 experimental。

## 设计原则

- **原生优先**：表单控件使用原生 HTML；复合/浮层组件使用 ARIA 组合，不把可交互元素降级为 `div`。
- **契约先于实现**：`aria-*`、`data-*` 与键盘语义只写在 `packages/primitives`，框架层不得重复实现。
- **Token 是唯一事实来源**：组件不硬编码颜色；Tailwind 只是可选适配层。
- **知识可验证**：每个 `must` 无障碍行为都有 testId，`kavo validate --trace` 可证明。
- **状态完整**：Appearance / Interaction / Data 三轴状态都要有 story 和测试。
- **不虚标 stable**：stable 需要自动化 + 人工 VoiceOver 证据。

## 文档

- 设计记录：`docs/superpowers/specs/2026-11-30-kavo-ui-initialization-design.zh.md`
- Base UI parity：`docs/parity/base-ui.zh.md`、`docs/superpowers/plans/2026-12-02-base-ui-parity.zh.md`
- 架构：`docs/architecture/`
- 设计语言：`docs/design/foundations.zh.md`
- 质量门槛：`docs/quality/gates.zh.md`
- Roadmap：`docs/roadmap.zh.md`
- Agent 指南：`AGENTS.md`、`skills/kavo-ui/SKILL.md`
- 产品与设计：`PRODUCT.md`、`DESIGN.md`

## License

MIT © 2026 Liting
