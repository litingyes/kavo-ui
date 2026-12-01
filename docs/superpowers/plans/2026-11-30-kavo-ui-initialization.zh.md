# Kavo UI 初始化实施计划

- 日期：2026-11-30
- 状态：已批准
- 设计记录：`docs/superpowers/specs/2026-11-30-kavo-ui-initialization-design.zh.md`

## 执行原则

- 严格按 Phase 0 → 10 顺序执行；每个 Phase 结束运行验证命令。
- 失败先修复，不静默降级、不跳过测试。
- 本地 Conventional Commits；不 push、不发布。
- 生成物（tokens dist、knowledge dist、schema JSON）按计划处理：schema JSON 提交，dist 忽略。

## Phase 0 — 设计记录

- [x] 设计记录 `docs/superpowers/specs/2026-11-30-kavo-ui-initialization-design.zh.md`
- [x] 实施计划（本文件）
- [x] `AGENTS.md` 初稿
- [x] `README.md` 初稿

## Phase 1 — Workspace 与工具链

- [x] root `package.json`、`pnpm-workspace.yaml`、`.npmrc`、`.nvmrc`、`.editorconfig`、`.gitignore`
- [x] `tsconfig.json` / `tsconfig.build.json`
- [x] `eslint.config.js`、Prettier 配置
- [x] `vitest.config.ts`、`vitest.setup.ts`、`playwright.config.ts`
- [x] 各 package 骨架与 `tsup.config.ts`
- [x] 安装依赖并通过空骨架检查

## Phase 2 — Design Tokens

- [x] DTCG primitive / semantic / dark / component token 文件
- [x] 构建脚本（别名、循环检测、CSS/JSON/TS/Tailwind 输出）
- [x] token 与对比度测试

## Phase 3 — Interaction Runtime

- [x] state / events / refs / id / dom / focus / layer / portal / scroll lock / presence / collection / roving focus
- [x] StrictMode、嵌套 layer、焦点恢复、scroll lock、presence 测试

## Phase 4 — Knowledge Schema

- [x] Zod component / pattern schema
- [x] 生成 Draft 2020-12 JSON Schema
- [x] Zod + Ajv 双向校验测试

## Phase 5 — Primitives

- [x] Button、Field、Input、Tabs、Dialog primitives
- [x] 受控/非受控、键盘、ARIA 关联、焦点恢复、嵌套 Dialog 测试

## Phase 6 — UI

- [x] 五个组件的 Ink & Cobalt 样式、状态、stories
- [x] CSS layers、RTL、reduced-motion、forced-colors
- [x] 组件测试

## Phase 7 — Knowledge / CLI

- [x] 5 个 component manifest + guide + examples
- [x] confirmation pattern manifest + guide + example
- [x] API 提取、`knowledge.json`、Zod/Ajv 校验
- [x] CLI list/search/inspect/validate --trace
- [x] traceability 测试

## Phase 8 — Storybook 与文档

- [x] Storybook 10 配置、主题、a11y addon
- [x] Foundations/Architecture/Knowledge/Quality MDX
- [x] 中文架构/设计/质量/roadmap 文档
- [x] `PRODUCT.md` / `DESIGN.md`
- [x] `skills/kavo-ui/SKILL.md`
- [x] `README.md`

## Phase 9 — 浏览器与 a11y

- [x] 交互、键盘、axe、ARIA snapshot、adapt、visual 测试
- [x] 人工清单与 a11y matrix
- [x] Chromium/Firefox/WebKit/mobile-webkit 通过

## Phase 10 — CI 与最终验证

- [x] `.github/workflows/ci.yml`
- [x] 全量验证命令通过
- [x] 本地提交序列完成，`git status` 干净

## 验收命令

```bash
pnpm install
pnpm tokens:build
pnpm knowledge:schemas
pnpm knowledge:build
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm build-storybook
pnpm test:browser
pnpm test:a11y

pnpm kavo list
pnpm kavo inspect dialog
pnpm kavo inspect dialog --json
pnpm kavo search "confirmation"
pnpm kavo validate --trace
```

## 验证结果（2026-12-01）

| 命令                         | 结果                                                                |
| ---------------------------- | ------------------------------------------------------------------- |
| `pnpm typecheck`             | 通过                                                                |
| `pnpm lint`                  | 通过                                                                |
| `pnpm test`                  | 138 tests / 25 files                                                |
| `pnpm build`                 | 5 个包构建通过                                                      |
| `pnpm build-storybook`       | 通过（含 a11y addon）                                               |
| `pnpm build-storybook:test`  | 通过（测试构建）                                                    |
| `pnpm test:browser`          | 227 passed / 29 skipped（Chromium、Firefox、WebKit、mobile-webkit） |
| `pnpm kavo validate --trace` | 6 条目、46 个 must 行为、0 missing                                  |

人工 VoiceOver/Safari 证据尚未记录，组件保持 beta。
