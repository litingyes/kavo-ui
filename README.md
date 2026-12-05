# Kavo UI

**An Agent-native Design System.** Beautifully crafted components. Structured design knowledge. Reliable AI-generated interfaces.

Kavo 是一套面向 AI 时代的 UI 基础设施：组件由人精心设计和维护，页面由 Agent 可靠组合。

> 当前状态：**Wave 9C 完成**。44 个组件（37 个 Base UI parity + 7 个 Kavo 自有应用层组件）全部
> beta；5 个 pattern（Confirmation、Data Table、Select Field、Dialog Form、Table Selection）
> experimental。打包/tarball 安装、独立消费应用、SSR、React 18 与消费端 CLI 已证明；guide 与
> 示例已内嵌进 `knowledge.json`，安装后 `kavo inspect` 可直接读取；4 任务 × 2 条件的 agent pilot
> 8/8 通过验收，下一步主线见 [`docs/roadmap.zh.md`](docs/roadmap.zh.md)。`pnpm kavo parity --strict`
> 仍为 0 planned / 0 partial，stable 需要人工 VoiceOver 证据。覆盖台账见
> [`packages/knowledge/parity/base-ui.json`](packages/knowledge/parity/base-ui.json)，范围与排除项见
> [`docs/parity/base-ui.zh.md`](docs/parity/base-ui.zh.md)。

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
pnpm build
pnpm pack:verify        # 打包并校验 exports/bin/files
pnpm tokens:build
pnpm storybook          # http://127.0.0.1:6006
pnpm check              # Oxlint + Oxfmt + landmines
pnpm test               # Vitest
pnpm build-storybook:test
pnpm test:browser       # Playwright（CI 用静态 Storybook）
VISUAL=1 pnpm test:browser -- tests/browser/visual.spec.ts   # 本地像素基线
pnpm --dir examples/console run setup   # 从 tarball 安装消费示例
pnpm test:consumer      # 消费示例的浏览器 a11y/样式/320px 检查
pnpm visual:capture     # 生成模型走查截图（light/dark）
CAPTURE_COMPONENTS=card,table pnpm visual:capture   # 只重拍指定组件
# 或一条命令：pnpm test:browser:ci
```

CLI：

```bash
pnpm kavo list
pnpm kavo inspect dialog
pnpm kavo inspect dialog --section guide,examples
pnpm kavo search "confirmation"
pnpm kavo validate --trace
pnpm kavo parity --strict
pnpm kavo parity --missing
```

## 消费示例（Wave 8）

[`examples/console`](examples/console/README.md) 是一个**不在根 workspace** 的独立 pnpm 项目。
它不解析 workspace 源码，只从 `.artifacts/pack/*.tgz` 安装，用来证明真实的消费者路径：

```bash
pnpm build
pnpm pack:verify
pnpm --dir examples/console run setup
pnpm --dir examples/console run check:install
pnpm --dir examples/console run typecheck
pnpm --dir examples/console run build
pnpm --dir examples/console run ssr
pnpm --dir examples/console run cli:smoke
pnpm test:consumer
```

Agent pilot 的设计、8 次运行结果、盲评与摩擦清单见
[`docs/benchmarks/2026-12-04-consumer-first.zh.md`](docs/benchmarks/2026-12-04-consumer-first.zh.md)。

## 验证状态（Wave 9C）

| 项               | 结果                                                                                                                                                                                          |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TypeScript       | `tsc --noEmit` 通过                                                                                                                                                                           |
| Vite+ `vp check` | Oxlint + Oxfmt + landmines 通过                                                                                                                                                               |
| Vitest           | 636 tests / 152 files                                                                                                                                                                         |
| Playwright       | 2400 tests：1997 passed / 403 skipped（Chromium、Firefox、WebKit、mobile-webkit）                                                                                                             |
| axe              | 169 个组件/pattern 级扫描（light/dark）零 violation                                                                                                                                           |
| ARIA snapshot    | 30 个场景：Dialog、Tabs、Field、Form、选择控件、disclosure、Tooltip、Popover、PreviewCard、Select、Menu（含 submenu）、Combobox、NavigationMenu、Toast、Drawer、Table、Pagination、Breadcrumb |
| Knowledge trace  | 44 components + 5 patterns；313 个行为（243 个 must），0 missing                                                                                                                              |
| Token            | 241 tokens，含 light/dark 对比度测试                                                                                                                                                          |
| 视觉契约         | 44 组件 × light/dark computed-style；原生控件隐藏、焦点环、主题表面、story console sweep                                                                                                      |
| 模型视觉走查     | 44/44 pass；88 张 light/dark 截图（`packages/knowledge/evidence/visual/`）；reviewer `model:deepseek-v4.1-flash`                                                                              |
| Base UI parity   | 37 covered / 0 partial / 0 planned + 7 extensions；`pnpm kavo parity --strict`                                                                                                                |
| 打包契约         | 6 个包；exports/bin/files 0 error；workspace/file 协议 0 残留                                                                                                                                 |
| 消费应用         | `examples/console`：tarball 安装、SSR、React 18.3、consumer Playwright（light/dark axe 0、320px 无溢出）                                                                                      |
| Agent pilot      | 8/8 验收通过；盲评 knowledge 4.25 / package 3.75；摩擦与 Wave 9 排序见 benchmark 报告                                                                                                         |

每个 beta 组件都通过自动视觉契约（`verification.visual: true`）与模型截图走查
（`verification.visualReview` 44/44 pass），但人工 VoiceOver/Safari 证据尚未记录，因此 44 个组件
全部保持 **beta**，不标 stable；5 个 pattern 为 experimental。Wave 9C 后的知识统计：
44 components + 5 patterns、313 个行为（243 个 `must`）、0 missing；guide 与示例源码内嵌在
`knowledge.json`，`kavo inspect` 默认输出 `## Guide` / `## Recipe` 与代码块。`covered` 表示台账范围内
parts/scenarios 已覆盖；Menu 顶层 hover、多选/chips、async、toast priority/limit、drawer swipe/snap
等排除项逐条记录在台账，不静默略过。Wave 7 的 Card/Badge/Skeleton/Empty/Table/Pagination/Breadcrumb
不改变 Base UI 的 37 项覆盖结论，只在 `extensions` 中登记。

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
- Wave 7 App Surfaces：`docs/superpowers/plans/2026-12-04-app-surfaces.zh.md`
- Wave 8 Consumer First：`docs/benchmarks/2026-12-04-consumer-first.zh.md`、`docs/superpowers/plans/2026-12-04-consumer-first.zh.md`
- Wave 9A/9B 组合阻塞：`docs/superpowers/specs/2026-12-05-composition-blockers-design.zh.md`
- Wave 9C 知识随包与 recipe：`docs/superpowers/specs/2026-12-05-knowledge-recipes-design.zh.md`、`docs/superpowers/plans/2026-12-05-knowledge-recipes.zh.md`
- 架构：`docs/architecture/`
- 设计语言：`docs/design/foundations.zh.md`
- 质量门槛：`docs/quality/gates.zh.md`
- 交付标准与视觉验收：`docs/quality/delivery-standard.zh.md`
- 视觉审计：`docs/quality/visual-audit.zh.md`
- Roadmap：`docs/roadmap.zh.md`
- Agent 指南：`AGENTS.md`、`skills/kavo-ui/SKILL.md`
- 产品与设计：`PRODUCT.md`、`DESIGN.md`

## License

MIT © 2026 Liting
