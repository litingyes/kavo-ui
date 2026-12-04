# Kavo 架构总览

## 1. 定位

Kavo 是一套 **Agent-native 的 Production-grade UI System**：

- 组件由人精心设计和维护。
- 页面由 Agent 可靠组合。
- 组件知识不是文档附属品，而是可检索、可验证的核心产品能力。

v0.1 pilot 交付 Button、Field、Input、Tabs、Dialog 与 confirmation pattern，验证了整套 Runtime + Knowledge + Verification 架构。Base UI Parity Program（Wave 0–6）已闭环：按 `packages/knowledge/parity/base-ui.json` 覆盖 Base UI 的 37 个组件与 4 个工具；Wave 7 补齐 7 个 Kavo 自有应用层组件，并在台账 `extensions` 中登记。

## 2. 分层模型

| 层              | 包                                  | 职责                                                                         |
| --------------- | ----------------------------------- | ---------------------------------------------------------------------------- |
| Kernel          | `@kavo-ui/core`                     | 框架无关 DOM：focus / layer / portal / presence / roving focus / id / events |
| Contracts       | `@kavo-ui/primitives`               | 无障碍契约：角色、ARIA 关系、键盘语义、稳定 `data-*`；不产出元素             |
| Design System   | `@kavo-ui/tokens`、`@kavo-ui/react` | DTCG token、React 绑定（`/unstyled`）、Ink & Cobalt 主题、样式、变体         |
| Knowledge       | `@kavo-ui/knowledge`                | Zod/JSON Schema、manifest、guide、API 提取、Base UI parity 台账与验证        |
| Agent Interface | `@kavo-ui/cli`、`skills/kavo-ui`    | 检索、安装/检查、parity 报告、Agent 工作流                                   |

`@kavo-ui/cli` 和 Storybook 都消费同一份 `knowledge.json`；未来的 MCP、Registry 也应如此。

### 包命名

npm scope 统一为 `@kavo-ui`，styled 组件主入口为 `@kavo-ui/react`。`kavo` 品牌前缀保留在非 npm 的运行时表面：`--kavo-*` 自定义属性、`kavo-*` class、`@layer kavo.*`、`data-kavo-theme`、`kavo` CLI 命令与 `kavo-ui` skill 名。目录名与包名保持一致。

| 目录                  | 包                    | 说明                                 |
| --------------------- | --------------------- | ------------------------------------ |
| `packages/core`       | `@kavo-ui/core`       | 内部包，未来随 primitives 发布或内联 |
| `packages/primitives` | `@kavo-ui/primitives` | 无障碍契约（prop getter，不渲染）    |
| `packages/tokens`     | `@kavo-ui/tokens`     | DTCG token、主题与 CSS 变量          |
| `packages/react`      | `@kavo-ui/react`      | styled 组件主入口，含 `./styles.css` |
| `packages/knowledge`  | `@kavo-ui/knowledge`  | schema、manifest、guide 与生成产物   |
| `packages/cli`        | `@kavo-ui/cli`        | `kavo` 命令，消费 `knowledge.json`   |
| `apps/storybook`      | `@kavo-ui/storybook`  | 私有工作台，不发布                   |

## 3. 包依赖

```text
tokens
core
primitives ──> core
react ────────> primitives, core
knowledge ───> (dev) react, primitives, core
cli ─────────> knowledge
storybook ───> tokens, react, primitives, knowledge
tests ───────> storybook (runtime)
```

所有包在 v0.1 都是 `private: true`，不发布 npm。`@kavo-ui/core` 是内部包；未来要么发布，要么被 primitives 内联。core 与 primitives 都不依赖任何框架：React 绑定集中在 `packages/react/src/runtime`（hooks）与 `packages/react/src/unstyled`（渲染），均不对外暴露。

`@kavo-ui/knowledge` 的打包入口是 `dist/index.js`（schema、parity、validate、search、render 与 trace 的运行时）；`extractApi` 与 `loadKnowledgeSources` 是仓库构建期工具，不再从根入口导出，避免把 `react-docgen-typescript` 带进消费者运行时。

## 4. 数据流

```text
DTCG tokens ──build──> CSS 变量 / tokens.json / TS 类型 / tailwind.css
UI + Primitives 源码 ──react-docgen-typescript──> 生成的 API 数据
manifest + guide + examples + API 数据 ──knowledge build──> knowledge.json
Base UI 场景台账 + Kavo manifest ──validate──> parity.json
knowledge.json / parity.json ──> CLI / Storybook / 未来 MCP / 未来 Registry
packages build ──pnpm pack──> .artifacts/pack/*.tgz ──file: overrides──> examples/console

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
| Parity    | 场景对齐而非 API 克隆；37 组件 + 4 工具台账；不引入 Base UI 运行时依赖       |
| 框架中立  | Kernel 与契约层零框架依赖；React 绑定在 `@kavo-ui/react`，Vue 复用同一契约   |
| 多框架    | 架构已就绪，Vue 绑定待真实用户；见 `framework-strategy.zh.md`                |
| 样式      | 原生 CSS + CSS Variables + Cascade Layers；组件不依赖 Tailwind               |
| Token     | DTCG JSON 三层：primitive / semantic / component                             |
| 主题      | `data-kavo-theme="light"` / `"dark"`，CSS 变量切换                           |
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
