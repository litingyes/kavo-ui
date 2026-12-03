# 组件标准目录 v0.1

本目录把每个组件的标准来源、关键要求和验证方式固定下来。`source` 区分标准要求与 Kavo 产品选择；`level` 区分 must/should/may。

## Button

| 项   | 内容                                                 |
| ---- | ---------------------------------------------------- |
| 标准 | HTML button、WCAG 2.2 AA                             |
| 语义 | 原生 `<button>`，默认 `type="button"`                |
| 名称 | 内容或 `aria-label`                                  |
| 键盘 | Enter / Space 原生激活                               |
| 状态 | disabled 不可聚焦；loading 时 `aria-busy` + disabled |
| 验证 | role/name、键盘、disabled、loading、ref、submit type |

## Field

| 项   | 内容                                                                             |
| ---- | -------------------------------------------------------------------------------- |
| 标准 | HTML forms、WCAG 2.2 AA                                                          |
| 语义 | `<label for>`、description/error id                                              |
| 关联 | `aria-describedby` 合并 description + error                                      |
| 状态 | invalid → `aria-invalid`；required → 原生 required；disabled/readOnly → 原生属性 |
| 播报 | error `role="alert"`                                                             |
| 验证 | label 关联、describedby、invalid、required、disabled、readOnly、controlId        |

## Input

| 项   | 内容                                                            |
| ---- | --------------------------------------------------------------- |
| 标准 | HTML input、WCAG 2.2 AA                                         |
| 语义 | 原生 `<input>`                                                  |
| 关联 | 消费 Field context 的 id、invalid、disabled、required、readOnly |
| 状态 | `data-size`、`data-invalid`、`data-disabled`、`data-readonly`   |
| 验证 | 独立 aria-label、Field 关联、controlled、size、invalid          |

## Tabs

| 项   | 内容                                                                          |
| ---- | ----------------------------------------------------------------------------- |
| 标准 | WAI-ARIA 1.2、APG Tabs、WCAG 2.2 AA                                           |
| 语义 | tablist / tab / tabpanel；`aria-selected`、`aria-controls`、`aria-labelledby` |
| 焦点 | roving tabIndex；方向键/Home/End；disabled 跳过                               |
| 模式 | automatic 聚焦即选中；manual 需 Enter/Space                                   |
| 方向 | horizontal/vertical；RTL 水平反向                                             |
| 验证 | roles、selection、键盘、manual、orientation、RTL、controlled、first-tab       |

## Dialog

| 项   | 内容                                                                                                           |
| ---- | -------------------------------------------------------------------------------------------------------------- |
| 标准 | WAI-ARIA 1.2、APG Dialog (Modal)、WCAG 2.2 AA                                                                  |
| 语义 | `role="dialog"` / `alertdialog`；`aria-modal`；Title/aria-label；Description 可选                              |
| 焦点 | 打开进入；Tab 循环；关闭恢复                                                                                   |
| 关闭 | Escape/outside press 可配置；只有顶层响应                                                                      |
| 背景 | 背景 inert；scroll lock 引用计数                                                                               |
| 嵌套 | 只关顶层；父 Dialog 保持打开                                                                                   |
| 验证 | open、accessible name、focus enter/trap/restore、Escape、outside、scroll lock、nested、controlled、alertdialog |

## Confirmation Pattern

| 项   | 内容                                       |
| ---- | ------------------------------------------ |
| 标准 | APG Alert Dialog、WCAG 3.3.4               |
| 语义 | `role="alertdialog"`                       |
| 焦点 | 初始焦点在 Cancel                          |
| 关闭 | outside press 禁用；Escape 与 Cancel 可用  |
| 内容 | Title 命名对象与动作；Description 说明后果 |
| 约束 | Cancel 始终可用；破坏性按钮不是默认焦点    |

## 行为 id 对照

| 组件   | must 行为                                                                                                                  |
| ------ | -------------------------------------------------------------------------------------------------------------------------- |
| Button | native-element、accessible-name、keyboard-activation、disabled、loading-state                                              |
| Field  | label-association、description-error-association、invalid-state、required-state、disabled-readonly                         |
| Input  | native-element、label-association、description-error-association、invalid-state、required-state、disabled-readonly         |
| Tabs   | roles、selection、keyboard-navigation、manual-activation                                                                   |
| Dialog | open、accessible-name、focus-enters、focus-trap、focus-restore、escape-to-close、outside-press、scroll-lock、nested-layers |

`kavo validate --trace` 会证明这些 id 出现在测试文件中。

## 视觉验收

视觉要求的完整清单见 `delivery-standard.zh.md` 的 VD-1–VD-12；自动化证据在
`packages/react/src/styles/style-contract.test.ts` 与 `tests/browser/style.spec.ts`。

| 组件   | 视觉要点                                               | 证据                        |
| ------ | ------------------------------------------------------ | --------------------------- |
| Button | 高度 28/36/40、圆角 8、primary 近黑填充、焦点环 ≥2px   | computed style + focus ring |
| Field  | label 13px/500、description 13px、error 使用 danger 色 | computed style              |
| Input  | 高度 36、字号 14、invalid 边框 danger                  | computed style + axe        |
| Tabs   | 指示器 2px、选中态清晰、RTL 方向正确                   | focus ring + adapt          |
| Dialog | 圆角 16、surface-overlay 表面、scrim、阴影             | theme surface               |

组件级状态与待办见 `visual-audit.zh.md`；人工验收记录写入
`packages/knowledge/evidence/<id>.visual.json`。
