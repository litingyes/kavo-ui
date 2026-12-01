# Kavo UI

**An Agent-native Design System.** Beautifully crafted components. Structured design knowledge. Reliable AI-generated interfaces.

Kavo 是一套面向 AI 时代的 UI 基础设施：组件由人精心设计和维护，页面由 Agent 可靠组合。

> 当前状态：**v0.1 pilot（beta，未发布）**。本轮包含 Button、Field、Input、Tabs、Dialog 与 confirmation pattern。

## 四层模型

| 层              | 内容                                           | 包                                     |
| --------------- | ---------------------------------------------- | -------------------------------------- |
| Runtime         | 自研 Interaction Runtime + unstyled primitives | `@kavo-ui/core`、`@kavo-ui/primitives` |
| Design System   | Ink & Cobalt 视觉、组件、主题                  | `@kavo-ui/tokens`、`@kavo-ui/react`    |
| Knowledge       | Component/Pattern Schema、manifest、API、验证  | `@kavo-ui/knowledge`                   |
| Agent Interface | CLI、Skill、AGENTS.md；MCP 未来消费者          | `@kavo-ui/cli`、`skills/kavo-ui`       |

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
```

## 验证状态

| 项               | 结果                                                   |
| ---------------- | ------------------------------------------------------ |
| TypeScript       | `tsc --noEmit` 通过                                    |
| Vite+ `vp check` | Oxlint + Oxfmt + landmines 通过                        |
| Vitest           | 138 tests / 25 files                                   |
| Playwright       | 227 passed（Chromium、Firefox、WebKit、mobile-webkit） |
| axe              | 31 个组件级扫描（light/dark）零 violation              |
| ARIA snapshot    | Dialog、Tabs、Field                                    |
| Knowledge trace  | 5 components + 1 pattern；46 个 must 行为，0 missing   |
| Token            | 172 tokens，含 light/dark 对比度测试                   |

人工 VoiceOver/Safari 证据尚未记录，因此组件保持 **beta**，不标 stable。

## 设计原则

- **原生优先**：Button/Input/Field 使用原生 HTML；只有 Tabs/Dialog 使用 ARIA 组合。
- **Token 是唯一事实来源**：组件不硬编码颜色；Tailwind 只是可选适配层。
- **知识可验证**：每个 `must` 无障碍行为都有 testId，`kavo validate --trace` 可证明。
- **状态完整**：Appearance / Interaction / Data 三轴状态都要有 story 和测试。
- **不虚标 stable**：stable 需要自动化 + 人工 VoiceOver 证据。

## 文档

- 设计记录：`docs/superpowers/specs/2026-11-30-kavo-ui-initialization-design.zh.md`
- 架构：`docs/architecture/`
- 设计语言：`docs/design/foundations.zh.md`
- 质量门槛：`docs/quality/gates.zh.md`
- Roadmap：`docs/roadmap.zh.md`
- Agent 指南：`AGENTS.md`、`skills/kavo-ui/SKILL.md`
- 产品与设计：`PRODUCT.md`、`DESIGN.md`

## License

MIT © 2026 Liting
