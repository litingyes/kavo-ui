# 质量门槛与发布清单

## 1. 质量等级

| 等级         | 标准                                                                                                                    |
| ------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Experimental | Schema 通过；source/guide 存在；API 可探索                                                                              |
| Beta         | Story 文件与导出存在；至少一个 test 文件；axe 开启；所有 `must` 行为有 testId；键盘/焦点/ARIA 测试通过                  |
| Stable       | Beta + visual 证据 + 人工 VoiceOver/Safari `pass` + 所有行为可追溯 + RTL/forced-colors/reduced-motion/320px reflow 证据 |

本轮 5 个组件全部 **beta**；confirmation pattern **experimental**。不虚标 stable。

## 2. 自动化门禁

```bash
pnpm tokens:build
pnpm knowledge:build
pnpm typecheck
pnpm check
pnpm test
pnpm build
pnpm build-storybook
pnpm test:browser
pnpm test:a11y
pnpm kavo validate --trace
pnpm kavo parity
```

| 层        | 工具                                | 阻断条件                                                   |
| --------- | ----------------------------------- | ---------------------------------------------------------- |
| 类型      | TypeScript                          | 任何错误                                                   |
| 静态      | Vite+（Oxlint + Oxfmt + landmines） | 任何 error 或格式差异                                      |
| Token     | Vitest + culori                     | 对比度低于阈值                                             |
| 单元/组件 | Vitest + Testing Library            | 任何失败                                                   |
| 知识      | Zod + Ajv + trace                   | schema 失败、文件缺失、story 缺失、testId 未命中           |
| Parity    | Zod + `kavo parity`                 | 台账非法、Kavo 映射缺失、`--strict` 下仍有 planned/partial |
| 浏览器    | Playwright Chromium/Firefox/WebKit  | 任何失败                                                   |
| 无障碍    | axe-core                            | 组件相关规则任何 violation                                 |
| ARIA      | `toMatchAriaSnapshot`               | snapshot 不匹配                                            |
| 自适应    | Playwright                          | 320px 横向滚动、RTL、forced-colors、reduced-motion 失败    |

## 3. 人工门禁

Stable 之前必须完成：

- 键盘-only 走查：Tab 顺序、焦点可见、无键盘陷阱、Escape、Enter/Space。
- VoiceOver + Safari：名称、角色、状态、Dialog 播报、Tabs 选中、错误播报。
- 200%/400% 缩放；320px 宽度无横向滚动。
- 强制色彩/高对比下边框与焦点可见。
- 减少动效下 Dialog 仍可开关。
- RTL（如适用）方向键与布局正确。

证据写入 manifest 的 `verification.a11y.manual`，格式见 `manual-checklist.zh.md`。

## 4. CI 流程

```text
checkout
  → pnpm install --frozen-lockfile
  → pnpm typecheck
  → pnpm check
  → pnpm test（含 traceability + contrast）
  → pnpm build
  → pnpm build-storybook:test
  → playwright install --with-deps chromium firefox webkit
  → pnpm test:browser（CI=1，静态 Storybook；axe/ARIA/keyboard/adapt）
  → pnpm kavo validate --trace
  → pnpm kavo parity --strict   # 0 planned / 0 partial；排除项见台账
```

提交前由 `.vite-hooks/pre-commit` 执行 `vp staged`，只检查暂存文件；CI 运行全量 `pnpm check`。

`build-storybook:test` 与 `build-storybook` 的区别：

- `build-storybook`：文档构建，包含 a11y addon，供人查看。
- `build-storybook:test`：测试构建，关闭 a11y addon。addon 在预览中自动运行 axe，会与 Playwright 的 axe 重复，并在 Firefox 的某些 Dialog story 上触发浏览器崩溃；Playwright 的 axe 扫描才是门禁。

- Visual 不进入 CI；ARIA snapshot 进入。
- 人工证据不进入 CI，但发布前用 `kavo validate --strict` 检查。
- 人工证据不进入 CI，但 `kavo validate --strict` 在发布前检查。
- axe 不是完整合规；不得把“零 violation”写成“WCAG 认证”。

## 5. 发布前检查

- [ ] 所有组件 beta/stable 状态与证据一致。
- [ ] `kavo validate --trace` 通过。
- [ ] Storybook 构建通过；light/dark 状态正常。
- [ ] Safari + VoiceOver 抽查记录（stable 必须 pass）。
- [ ] 已知限制更新。
- [ ] `CHANGELOG`/版本号更新（发布阶段再做）。
- [ ] 没有把未完成组件标为 stable。
