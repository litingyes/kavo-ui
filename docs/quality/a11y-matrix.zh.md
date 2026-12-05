# 无障碍追溯矩阵（v0.1 beta）

本矩阵回答一个具体问题：**某个无障碍要求，凭什么说它满足了？**

> 本文件记录 v0.1 基线证据，并持续追加 Base UI parity 与 Wave 7 组件、测试与 ARIA snapshot；
> 当前总量见 README。所有组件仍为 beta；stable 需要人工 VoiceOver 证据。

当前证据：

- **636** 个 Vitest 测试（kernel / 契约 / React 绑定 / tokens / knowledge / CLI / 样式契约）。
- **1997** 个 Playwright 测试通过（403 个按项目条件跳过）：Chromium、Firefox、WebKit、mobile-webkit；总计 2400。
- **169** 个组件/pattern 级 axe 扫描（light/dark）零 violation。
- **30** 个 ARIA snapshot：Dialog、Tabs、Field、Form、选择控件、Collapsible、Accordion、Toolbar、AlertDialog、Progress、Select、Menu（含 submenu）、Combobox、NavigationMenu、Toast、Drawer、Table、Pagination、Breadcrumb。
- `kavo validate --trace`：44 个组件 + 5 个 pattern、313 个行为（243 个 `must`）、0 missing。

人工 VoiceOver/Safari 证据尚未记录，因此所有组件保持 **beta**，不标 stable。9 个原 experimental 组件已在 Wave 7 证据收口中通过 beta 门禁。

| 组件           | 要求                                         | Vitest 证据                           | Playwright / axe 证据                                  | 人工 |
| -------------- | -------------------------------------------- | ------------------------------------- | ------------------------------------------------------ | ---- |
| Select         | combobox + listbox + 键盘                    | `select.*`                            | `select.spec.ts`、axe、ARIA snapshot                   | 待补 |
| Menu           | menu / menuitem / submenu / checkbox / radio | `menu.*`                              | `menu.spec.ts`、axe、ARIA snapshot（含 submenu）       | 待补 |
| Context Menu   | contextmenu / Shift+F10 / submenu            | `context-menu.*`                      | `context-menu.spec.ts`、axe                            | 待补 |
| Menubar        | menubar + roving focus + submenu             | `menubar.*`                           | `menubar.spec.ts`、axe                                 | 待补 |
| Combobox       | combobox + aria-activedescendant             | `combobox.*`                          | `combobox.spec.ts`、axe、ARIA snapshot                 | 待补 |
| Autocomplete   | 过滤建议                                     | `autocomplete.*`                      | `autocomplete.spec.ts`、axe                            | 待补 |
| NavigationMenu | nav + region + hover                         | `navigation-menu.*`                   | `navigation-menu.spec.ts`、axe、ARIA snapshot          | 待补 |
| Toast          | status + aria-live + 自动关闭 + pause        | `toast.*`                             | `toast.spec.ts`、axe、ARIA snapshot、pause hover/focus | 待补 |
| Drawer         | dialog + side + 焦点管理                     | `drawer.*`                            | `drawer.spec.ts`、axe、ARIA snapshot                   | 待补 |
| Button         | 原生 button + 默认 type                      | `button.native-element`               | `button.spec.ts` primary                               | 待补 |
| Button         | 可访问名称                                   | `button.accessible-name`              | `button.spec.ts` role/name                             | 待补 |
| Button         | Enter/Space 激活                             | `button.keyboard-activation`          | 原生按钮 + 键盘焦点测试                                | 待补 |
| Button         | disabled 不触发                              | `button.disabled`                     | `button.spec.ts` disabled                              | 待补 |
| Button         | loading → aria-busy + disabled               | `button.loading-state`                | `button.spec.ts` loading                               | 待补 |
| Button         | 可见焦点环                                   | CSS contract                          | `button.spec.ts` focus ring（Chromium/Firefox/WebKit） | 待补 |
| Field          | label 关联                                   | `field.label-association`             | `field.spec.ts` label + ARIA field tree                | 待补 |
| Field          | description/error 关联                       | `field.description-error-association` | `field.spec.ts` invalid wiring                         | 待补 |
| Field          | invalid → aria-invalid + alert               | `field.invalid-state`                 | `field.spec.ts` + axe                                  | 待补 |
| Field          | required 原生语义                            | `field.required-state`                | `field.spec.ts` + axe                                  | 待补 |
| Field          | disabled/readOnly                            | `field.disabled-readonly`             | `field.spec.ts`                                        | 待补 |
| Field          | 视觉星号 aria-hidden                         | `field.required-indicator-hidden`     | axe label 规则                                         | 待补 |
| Input          | 原生 input                                   | `input.standalone`                    | `field.spec.ts` sizes/read-only                        | 待补 |
| Input          | Field label 关联                             | `input.label-association`             | `field.spec.ts` with-field                             | 待补 |
| Input          | describedby                                  | `input.description-error-association` | `field.spec.ts` invalid                                | 待补 |
| Input          | aria-invalid                                 | `input.invalid-state`                 | axe all inputs                                         | 待补 |
| Input          | required                                     | `input.required-state`                | axe + `field.spec.ts`                                  | 待补 |
| Input          | disabled/readOnly                            | `input.disabled-readonly`             | `field.spec.ts`                                        | 待补 |
| Tabs           | roles 与关联                                 | `tabs.roles`                          | `tabs.spec.ts` + ARIA tabs tree                        | 待补 |
| Tabs           | aria-selected/tabIndex                       | `tabs.selection`                      | `tabs.spec.ts`                                         | 待补 |
| Tabs           | 方向键/Home/End                              | `tabs.keyboard-navigation`            | `tabs.spec.ts` Chromium/Firefox/WebKit                 | 待补 |
| Tabs           | manual activation                            | `tabs.manual-activation`              | `tabs.spec.ts`                                         | 待补 |
| Tabs           | vertical orientation                         | `tabs.orientation`                    | `tabs.spec.ts` vertical                                | 待补 |
| Tabs           | RTL                                          | `tabs.rtl`                            | `tabs.spec.ts` + `adapt.spec.ts`                       | 待补 |
| Tabs           | disabled 跳过                                | `tabs.disabled-skip`                  | `tabs.spec.ts` disabled                                | 待补 |
| Dialog         | 可访问名称                                   | `dialog.accessible-name`              | `dialog.spec.ts` + ARIA dialog tree                    | 待补 |
| Dialog         | 焦点进入                                     | `dialog.focus-enters`                 | `dialog.spec.ts` Cancel focused                        | 待补 |
| Dialog         | 焦点陷阱                                     | `dialog.focus-trap`                   | `dialog.spec.ts` Tab/Shift+Tab                         | 待补 |
| Dialog         | 焦点恢复                                     | `dialog.focus-restore`                | `dialog.spec.ts` trigger focused（含 WebKit）          | 待补 |
| Dialog         | Escape                                       | `dialog.escape-to-close`              | `dialog.spec.ts`                                       | 待补 |
| Dialog         | outside press                                | `dialog.outside-press`                | `dialog.spec.ts` confirmation ignores outside          | 待补 |
| Dialog         | scroll lock                                  | `dialog.scroll-lock`                  | `dialog.spec.ts` overflow hidden/restored              | 待补 |
| Dialog         | 背景 inert                                   | `dialog.background-inert`             | `dialog.spec.ts` inert + axe                           | 待补 |
| Dialog         | 嵌套层级                                     | `dialog.nested-layers`                | `dialog.spec.ts` nested                                | 待补 |
| Dialog         | alertdialog                                  | `dialog.alertdialog`                  | `dialog.spec.ts` + axe                                 | 待补 |
| Dialog         | controlled                                   | `dialog.controlled`                   | `dialog.spec.ts` defaultOpen                           | 待补 |

## Wave 2 追加证据

| 组件        | Playwright / axe                                        | ARIA snapshot |
| ----------- | ------------------------------------------------------- | ------------- |
| Collapsible | `collapsible.spec.ts`、axe default/open/disabled        | 是            |
| Accordion   | `accordion.spec.ts`、axe default/multiple/disabled      | 是            |
| Separator   | `separator.spec.ts`、axe horizontal/vertical/decorative | 否            |
| Avatar      | `avatar.spec.ts`、axe default/fallback/sizes            | 是            |
| Progress    | `progress.spec.ts`、axe default/complete/indeterminate  | 是            |
| Meter       | `meter.spec.ts`、axe default/poor                       | 否            |
| Toolbar     | `toolbar.spec.ts`、axe default/vertical/disabled        | 是            |
| AlertDialog | `alert-dialog.spec.ts`、axe open                        | 是            |

## Wave 3 追加证据

| 组件        | Playwright / axe                                      | ARIA snapshot |
| ----------- | ----------------------------------------------------- | ------------- |
| Slider      | `slider.spec.ts`、axe default/range/vertical/disabled | 是            |
| NumberField | `number-field.spec.ts`、axe default/bounds/disabled   | 是            |
| OTPField    | `otp-field.spec.ts`、axe default/filled/disabled      | 是            |
| ScrollArea  | `scroll-area.spec.ts`、axe default/horizontal/both    | 否            |

## Wave 4 追加证据

| 组件        | Playwright / axe                               | ARIA snapshot |
| ----------- | ---------------------------------------------- | ------------- |
| Popover     | `popover.spec.ts`、axe default/open/with-arrow | 是            |
| Tooltip     | `tooltip.spec.ts`、axe open/with-arrow         | 是            |
| PreviewCard | `preview-card.spec.ts`、axe open/with-arrow    | 是            |

## Wave 7 追加证据

| 组件       | Playwright / axe                                             | ARIA snapshot |
| ---------- | ------------------------------------------------------------ | ------------- |
| Card       | `card.spec.ts`、axe default light/dark                       | 否            |
| Badge      | `badge.spec.ts`、axe variants light/dark                     | 否            |
| Skeleton   | `skeleton.spec.ts`、axe text light/dark、reduced motion      | 否            |
| Empty      | `empty.spec.ts`、axe default light/dark                      | 否            |
| Table      | `table.spec.ts`、axe default light/dark、sort keyboard       | 是            |
| Pagination | `pagination.spec.ts`、axe default light/dark、links/disabled | 是            |
| Breadcrumb | `breadcrumb.spec.ts`、axe default light/dark                 | 是            |
| DataTable  | `data-table.spec.ts`、axe light/dark                         | 否            |

Wave 7 还修正了 9 个原 experimental 组件的 `verification.a11y.axe` 元数据，并补了
autocomplete / context-menu / menubar 的 dark axe 用例；这些组件在门禁通过后统一提升为 beta。
Checkbox 新增 `checkbox.accessible-name`：`aria-label` / `aria-labelledby` / `aria-describedby`
会转发到原生 input，供表格选择等无可见标签场景使用。

## 说明

- 无障碍要求现在由 `packages/primitives/src/<id>/contract.ts` 定义，`contract.test.ts` 与
  `packages/react/unstyled/<id>/*.test.tsx` 共同提供证据；框架层只负责渲染。
- axe 通过不等于完整合规；“人工”列是 stable 的必要条件。
- Playwright 的 WebKit 使用 Option+Tab 模拟 Safari 的 Full Keyboard Access；移动端跳过桌面 Tab 断言。
- 视觉验收分两层：computed-style 契约进 CI（`tests/browser/style.spec.ts`）；模型走查基于 `pnpm visual:capture` 截图并写入 `verification.visualReview`；像素基线仅在本地 `VISUAL=1` 运行。
- 人工走查步骤见 `manual-checklist.zh.md`；结果写入 `packages/knowledge/evidence/`。
