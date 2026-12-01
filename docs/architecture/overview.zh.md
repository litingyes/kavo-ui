# Kavo 架构总览

## 1. 定位

Kavo 是一套 **Agent-native 的 Production-grade UI System**：

- 组件由人精心设计和维护。
- 页面由 Agent 可靠组合。
- 组件知识不是文档附属品，而是可检索、可验证的核心产品能力。

本轮（v0.1 pilot）只交付 Button、Field、Input、Tabs、Dialog 与 confirmation pattern，目标不是组件数量，而是验证整套 Runtime + Knowledge + Verification 架构。

## 2. 四层模型

| 层              | 包                            | 职责                                                                          |
| --------------- | ----------------------------- | ----------------------------------------------------------------------------- |
| Runtime         | `@kavo/core`                  | state / events / refs / id / focus / layer / portal / presence / roving focus |
| Primitives      | `@kavo/primitives`            | 无样式组件、行为契约、稳定 `data-*`                                           |
| Design System   | `@kavo/tokens`、`@kavo/ui`    | DTCG token、Ink & Cobalt 主题、样式、变体                                     |
| Knowledge       | `@kavo/knowledge`             | Zod/JSON Schema、manifest、guide、API 提取、验证                              |
| Agent Interface | `@kavo/cli`、`skills/kavo-ui` | 检索、安装/检查、Agent 工作流                                                 |

`@kavo/cli` 和 Storybook 都消费同一份 `knowledge.json`；未来的 MCP、Registry 也应如此。

## 3. 包依赖

```text
tokens
core
primitives ──> core
ui ──────────> primitives, core
knowledge ───> (dev) ui, primitives, core
cli ─────────> knowledge
storybook ───> tokens, ui, primitives, knowledge
tests ───────> storybook (runtime)
```

所有包在 v0.1 都是 `private: true`，不发布 npm。`@kavo/core` 是内部包；未来要么发布，要么被 primitives 内联。

## 4. 数据流

```text
DTCG tokens ──build──> CSS 变量 / tokens.json / TS 类型 / tailwind.css
UI + Primitives 源码 ──react-docgen-typescript──> 生成的 API 数据
manifest + guide + examples + API 数据 ──knowledge build──> knowledge.json
knowledge.json ──> CLI / Storybook / 未来 MCP / 未来 Registry
stories + tests + 人工证据 ──verification──> kavo validate ──> 质量门槛
```

关键原则：

1. **API 不手写。** manifest 不存 props；props 从 TypeScript 源码提取。
2. **知识只有一个来源。** 文档、CLI、未来 MCP 都读 `knowledge.json`。
3. **证据可追溯。** 每个 `must` 行为都有 testId，CLI 能证明它出现在测试文件中。

## 5. 技术决策

| 议题      | 决策                                                                         |
| --------- | ---------------------------------------------------------------------------- |
| Primitive | 自研 Interaction Runtime + 自研组件；Base UI/React Aria 仅作参考             |
| 样式      | 原生 CSS + CSS Variables + Cascade Layers；组件不依赖 Tailwind               |
| Token     | DTCG JSON 三层：primitive / semantic / component                             |
| 主题      | `data-kavo-theme="light                                                      | dark"`，CSS 变量切换 |
| 组件 API  | Compound parts；受控命名统一；稳定 `data-*`                                  |
| 多态      | v0.1 不做 `asChild` / polymorphic API                                        |
| 文档      | Storybook 作为组件工作台与状态画廊；中文战略文档在 `docs/`                   |
| 验证      | Vitest + Testing Library + Playwright + axe + ARIA snapshot + 人工 VoiceOver |
| 发布      | 本轮不发布；组件走 npm、Patterns/Blocks 后续走 shadcn 兼容 Registry          |

## 6. 边界

- 现代 evergreen 浏览器：OKLCH、CSS Layers、`inert`、CSS Nesting。
- Portal 主题继承依赖全局主题作用域；子树主题 + Portal 的限制已文档化。
- 组件不强制安装 Geist；消费者可替换 `--kavo-font-sans`。
- 视觉回归只在本地跑，不作为 CI 门禁；ARIA snapshot、axe、键盘/焦点、RTL/forced-colors/reduced-motion 进入 CI。
- APG 是指导性模式，不是生产代码；WCAG 2.2 AA 是目标，不声称认证。
