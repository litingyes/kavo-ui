# Base UI 场景对齐（ADR 0002）

- 日期：2026-12-02
- 状态：已批准，分波执行
- 影响范围：`@kavo-ui/core`、`@kavo-ui/primitives`、`@kavo-ui/react`、`@kavo-ui/knowledge`、`@kavo-ui/cli`
- 上游快照：Base UI 1.9.0，`https://base-ui.com/llms.txt`，2026-12-02

## 1. 问题

Kavo 的 v0.1 pilot 只交付了 Button、Field、Input、Tabs、Dialog 五个组件。Base UI 当前覆盖
**37 个组件 + 4 个工具**（此前口误记作 35，漏掉了 Alert Dialog、Checkbox Group 等）。缺口不只是
组件数量，而是表单状态、浮层定位、集合导航、手势与反馈这几类能力都还没有在 Kavo 的契约层出现过。

## 2. 决策

**选择场景对齐，不选择 API 克隆，也不包装 Base UI。**

- 覆盖 Base UI 组件的角色、ARIA 关系、键盘语义、受控/非受控、表单集成、组合场景和边缘场景。
- 保留 Kavo 的 compound parts、原生优先、`data-*` 契约与 token 视觉。
- 不引入 `@base-ui/react` / Floating UI / React Aria 运行时依赖；kernel 在 `@kavo-ui/core` 自研。
- 不引入 `asChild` / `render` / 多态 API；用显式 part 覆盖同一场景。
- Base UI 仅作为参考实现与验收清单，不作为运行时或测试依赖。

被否决的方案：

1. **包装 Base UI**：最快，但公共 API、行为与发布节奏受上游影响，推翻 v0.1 的契约层决策。
2. **逐个组件照抄 Base UI API**：`render` prop、`Handle` 对象与 Kavo 的原生优先/显式 part 冲突；
   Agent 学到的 API 会在两个体系间漂移。
3. **只做文档映射**：无法证明行为，也无法为后续组件提供可执行的验收面。

## 3. 覆盖台账

唯一事实来源：`packages/knowledge/parity/base-ui.json`。

每条记录包含：

| 字段                | 含义                                           |
| ------------------- | ---------------------------------------------- |
| `id` / `name`       | 上游组件 id 与名称                             |
| `category`          | Kavo component category                        |
| `status`            | `covered` / `partial` / `planned` / `excluded` |
| `wave`              | 0–6，交付波次；`excluded` 为 null              |
| `kavo`              | 对应的 Kavo component id                       |
| `parts`             | 上游 part → Kavo part 的映射；无法映射为 null  |
| `excludedParts`     | 被替换的 part 及理由                           |
| `scenarios`         | 必须覆盖的场景清单                             |
| `gaps`              | `partial` 时的具体缺口                         |
| `excludedScenarios` | 有意替换/排除的场景及理由                      |
| `notes` / `reason`  | 实现说明或整条排除原因                         |

校验规则：

- 恰好 37 个组件、4 个工具；id 唯一。
- `covered` 不得有 `gaps`；`partial` 必须有 `gaps`；`excluded` 必须有 `reason`。
- `covered` / `partial` 的 `kavo` 必须指向真实 manifest；`planned` / `excluded` 不得引用。
- 每个 Kavo component 必须出现在台账或 `extensions` 中。
- `excludedParts` 必须在 `parts` 中映射为 null。

命令：

```bash
pnpm kavo parity
pnpm kavo parity --missing
pnpm kavo parity --wave 4
pnpm kavo parity --strict
```

## 4. 波次

| Wave | 内容                                                                                                      |
| ---- | --------------------------------------------------------------------------------------------------------- |
| 0    | 台账/schema/CLI/Storybook/文档 + DirectionProvider                                                        |
| 1    | Field/Form/Fieldset + Checkbox/CheckboxGroup/Switch/RadioGroup/Toggle/ToggleGroup                         |
| 2    | Collapsible/Accordion/Separator/Avatar/Progress/Meter/Toolbar/AlertDialog + Button/Input/Tabs/Dialog 对齐 |
| 3    | NumberField/OTPField/Slider/ScrollArea                                                                    |
| 4    | positioner/popup/hover kernel + Popover/Tooltip/PreviewCard                                               |
| 5    | collection kernel + Menu/ContextMenu/Menubar/Select/Combobox/Autocomplete/NavigationMenu                  |
| 6    | Toast/Drawer + 终局审计                                                                                   |

每波结束必须全绿才进入下一波；组件在门禁前保持 `experimental`，门禁后改 `beta`。stable 仍需人工
VoiceOver 证据，本计划不涉及。

### Wave 5–6 实施结果（2026-12-02）

37 个组件全部 `covered`，但 `covered` 的准确含义是：**范围内** parts/scenarios 已覆盖。以下能力
经评审后明确排除在 v0.1 范围之外，逐条记录在台账的 `excludedParts` / `excludedScenarios`：

- Menu / ContextMenu：顶层 hover 打开、backdrop、arrow、viewport、detached trigger。
- Select：多选/对象值、typeahead、modal scroll lock、scroll arrows、alignItemWithTrigger。
- Combobox / Autocomplete：多选/chips、async、result limit、virtualized list、非 list 的
  `aria-autocomplete` 模式。
- NavigationMenu：共享 viewport、嵌套/inline 子菜单、collision-aware placement。
- Toast：priority/limit、anchored toast、swipe、stacking/varying heights。
- Drawer：swipe、snap points、nested/indent、non-modal、virtual keyboard。

这些排除项不是缺口遗留，而是 v0.1 的产品边界；需要时应先改台账与范围，再实现，不能静默绕过。

### 2026-12-03 增量：Menu 子菜单

`Menu`、`ContextMenu`、`Menubar` 已支持 `SubmenuRoot` / `SubmenuTrigger`：ARIA 关系、
ArrowRight/ArrowLeft、Escape 单层关闭、`closeParentOnEsc`、hover 打开与关闭、兄弟子菜单互斥、
外部点击关闭整树、焦点恢复、RTL 与三级嵌套均有 unit / browser / axe / ARIA 证据。台账中这三个
条目的 submenu parts 与 scenarios 已从排除项移出；顶层 hover 打开仍不在 v0.1 范围内。

### 2026-12-03 增量：Toast manager

Toast 已支持 `update(id, patch)`、`promise(promise, { loading, success, error })`、按 `id` upsert 去重，
以及 hover/focus 暂停自动关闭（保留剩余时间）。`duration: 0` 保持持久；promise 的 loading 阶段持久，
settle 后按 success/error 的 duration 或 5000ms 关闭。台账中的 manager update/promise、dedupe、
pause 排除项已移出；queue limit/priority、anchored、swipe、stacking 仍排除。

## 5. API 原则

1. Compound parts，显式组合。
2. 原生优先：Checkbox/Switch/Radio/Input 使用真实表单控件。
3. 受控命名统一：`value/defaultValue/onValueChange`、`checked/defaultChecked/onCheckedChange`、
   `open/defaultOpen/onOpenChange`、`pressed/defaultPressed/onPressedChange`。
4. ARIA 与键盘语义只写在 `packages/primitives/src/<id>/contract.ts`。
5. 稳定 `data-*`：`data-state`、`data-disabled`、`data-invalid`、`data-orientation` 等；浮层追加
   `data-side`、`data-align`、`data-starting-style`、`data-ending-style`。
6. Token 是唯一视觉来源。
7. SSR 安全；浮层只在挂载后定位。
8. 只增不改：已有组件公共 API 保持兼容。

## 6. 有意排除

| 排除项                                  | 理由                          | 替代                                                |
| --------------------------------------- | ----------------------------- | --------------------------------------------------- |
| `render` / `asChild` / `className` 函数 | 无多态 API                    | 显式 part + 原生元素                                |
| `Handle` 对象                           | 公共 API 受上游影响           | `actionsRef` + `triggerId`                          |
| CSP Provider                            | 不注入 inline style/script    | 无                                                  |
| `mergeProps` / `useRender`              | 内部事件组合 / 无 render prop | `composeEventHandlers`；显式 part                   |
| Render-prop children                    | 无 render prop                | `format` / `getAriaValueText` / `match` / data 属性 |
| Navigation 嵌套子菜单 / Menu 顶层 hover | v0.1 范围外                   | 台账 `excludedScenarios`；Menu 子菜单已覆盖         |
| Combobox/Select 多选与 chips            | v0.1 范围外                   | CheckboxGroup + 自定义组合                          |
| Toast 队列 priority/limit               | v0.1 范围外                   | 当前 add/update/promise/close + duration            |
| Drawer swipe/snap/indent/non-modal      | v0.1 范围外                   | Dialog 模态侧滑面板                                 |
| Tabs pre-hydration script               | 不注入脚本                    | 挂载后测量 indicator                                |
| Tabs as links                           | 页面导航用链接                | 原生链接 / NavigationMenu                           |
| 内置虚拟化                              | 不引入虚拟化依赖              | `useFilteredItems` + 消费者虚拟化器                 |

## 7. 基础设施

| 能力                                         | 落点                                   | Wave |
| -------------------------------------------- | -------------------------------------- | ---- |
| Direction                                    | `core/direction` + `DirectionProvider` | 0    |
| Field/Form 状态与校验                        | `primitives/field` + React runtime     | 1    |
| Positioning / collision / arrow / autoUpdate | `core/position`                        | 4    |
| Popup dismissal / hover intent               | `core/layer` 扩展 + React hooks        | 4    |
| Collection / roving focus                    | `core/roving-focus`、`core/collection` | 5    |
| Number / OTP / Slider / Scroll helpers       | `core/*`                               | 3    |
| Toast queue                                  | `react/unstyled/toast`                 | 6    |
| Drawer 侧滑                                  | 未实现（台账排除）                     | 6    |

## 8. 刷新上游快照

Base UI 文档变化时：

1. 重新抓取 `llms.txt` 与对应组件页。
2. 在独立提交中更新 `library.snapshot` / `library.version`、`components` / `utilities` 数组。
3. 更新 `BASE_UI_COMPONENT_COUNT` / `BASE_UI_UTILITY_COUNT`（若数量变化）。
4. 运行 `pnpm knowledge:schemas`、`pnpm knowledge:build`、`pnpm test`、`pnpm kavo parity`。
5. 在提交信息中写明上游版本与变更摘要；不要在同一提交里顺手改组件实现。

## 9. 成功标准

- `pnpm kavo parity --strict`：0 planned / 0 partial。
- 37 个组件全部 `covered` 或有明确 `excluded`；4 个工具全部有结论。
- 全量门禁通过；新组件均为 beta。
- 无 Base UI/Floating UI 运行时依赖；无框架层手写 ARIA。

## 10. Kavo extensions（parity 之外）

Wave 7 新增的 Card、Badge、Skeleton、Empty、Table、Pagination、Breadcrumb 不属于 Base UI 1.9.0
快照。它们登记在台账的 `extensions` 数组里，`kavo parity` 用 id 把 manifest 映射到台账，
`kavo validate` 会拒绝未映射的组件。`extensions` 不计入 37 covered 的统计，也不改变
`--strict` 的 0 planned / 0 partial 结论。新增此类组件时，填 `id`、`name` 和一句
`reason`，说明它为什么是 Kavo 自有能力。
