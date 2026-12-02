# Base UI 场景对齐与全量覆盖实施计划

- 日期：2026-12-02
- 状态：已批准
- 设计记录：`docs/parity/base-ui.zh.md`
- 上游快照：Base UI 1.9.0（37 个组件 + 4 个工具）

## 执行原则

- 逐波执行：Wave 0 → 6；上一波全绿才进入下一波。
- 场景对齐，不克隆 API：保留 compound parts、原生优先、`data-*` 契约；不做 `asChild` / `render`。
- 契约先于实现：ARIA、键盘、`data-*` 只在 `packages/primitives`。
- 每个组件按既有 7 步流程：manifest → contract → unstyled → styled → stories/tests → browser → validate。
- 组件在波次门禁前 `experimental`，门禁后 `beta`；不标 stable。
- 不 push、不发布；本地 Conventional Commits。

## Wave 0 — Parity 台账与治理

- [x] `packages/knowledge/parity/base-ui.json`：37 + 4
- [x] Zod schema、JSON Schema、loader/validator
- [x] `kavo parity`（`--json` / `--missing` / `--wave` / `--strict`）
- [x] Storybook `Parity` 页
- [x] `DirectionProvider` + `getDirection`
- [x] 设计记录 `docs/parity/base-ui.zh.md`
- [x] roadmap / PRODUCT / README / AGENTS / skill / architecture / quality 文档
- [ ] Wave 0 全量门禁与提交

## Wave 1 — 表单基础与基础控件

组件：Field（升级）、Fieldset、Form、Checkbox、CheckboxGroup、Switch、RadioGroup、Toggle、ToggleGroup。

关键能力：

- Field：`validate`、`validationMode`、`validationDebounceTime`、`actionsRef`、`Field.Control`、`Field.Item`、
  `Field.Validity`、dirty/touched/filled/focused。
- Form：`errors`、`onClearErrors`、`onFormSubmit`、提交时聚焦首个无效控件。
- 控件：原生 input、受控/非受控、group/parent、form 提交、disabled/readOnly/required。
- 测试：contract 状态矩阵、React 行为、axe、ARIA snapshot、browser 键盘/表单。

门禁：`typecheck`、`check`、`test`、targeted Playwright、`kavo validate --trace`、`kavo parity`。

## Wave 2 — 披露、状态展示与已有组件对齐

组件：Collapsible、Accordion、Separator、Avatar、Progress、Meter、Toolbar、AlertDialog；
Button、Input、Tabs、Dialog 升级。

关键能力：

- Accordion/Collapsible：`keepMounted`、`hiddenUntilFound`、动画、方向键。
- Progress/Meter：`role=progressbar|meter`、`format`、`getAriaValueText`、indeterminate。
- Button：`focusableWhenDisabled`；`aria-busy` 移入契约。
- Tabs：`Indicator`、`keepMounted`、`data-activation-direction`。
- Dialog：`Viewport`、`actionsRef`、`triggerId`、`onOpenChangeComplete`、`initialFocus/finalFocus`。
- AlertDialog：`role=alertdialog`、禁用 pointer dismissal、显式初始焦点。

## Wave 3 — 独立复杂控件

组件：NumberField、OTPField、Slider、ScrollArea。

关键能力：

- NumberField：格式化/解析、step、scrub、wheel、locale、`role=spinbutton`。
- OTPField：分段输入、paste、autofill、mask、normalize、autoSubmit。
- Slider：单/双 thumb、step、vertical、RTL、thumb collision、`role=slider`。
- ScrollArea：双向滚动、overflow edge 状态、自定义 scrollbar、拖拽、RTL。

## Wave 4 — 浮层基础与简单浮层

组件：Popover、Tooltip、PreviewCard。

Kernel：

- `computePosition` / `autoUpdate` / arrow / virtual anchor / collision / RTL。
- layer manager 扩展 dismiss reason；hover intent；`usePopup`。
- 测试矩阵：12 placements、四边碰撞、滚动/ resize、RTL、reduced motion。

## Wave 5 — Menu / Listbox / Combobox / Navigation

> 实施记录（2026-12-02）：按 v0.1 范围交付单值/过滤基线。5B 的多选、对象值、scroll arrows、
> alignItemWithTrigger，5C 的 chips/async/虚拟化，5D 的共享 viewport/嵌套子菜单均未实现，
> 已在 `base-ui.json` 的 `excludedParts` / `excludedScenarios` 中逐条记录；`covered` 仅表示
> 范围内场景覆盖。Menu/Select 的 typeahead 已通过 `core/collection/typeahead` 实现。

拆成 5A–5D，独立门禁：

- 5A：collection / typeahead / list navigation / filter；Menu、ContextMenu、Menubar。
- 5B：Select（单/多选、对象值、分组、modal、scroll arrows、alignItemWithTrigger）。
- 5C：Combobox、Autocomplete（chips、过滤、async、activedescendant、虚拟化组合）。
- 5D：NavigationMenu（delay、共享 viewport、嵌套子菜单、links）。

## Wave 6 — Toast / Drawer / 终局审计

> 实施记录（2026-12-02）：Toast 交付 add/close/duration/aria-live；Drawer 交付 Dialog 之上的
> left/right/top/bottom 模态面板。update/promise、priority/limit/dedupe、anchored、swipe、
> snap points、indent、non-modal、virtual keyboard 均排除并在台账记录。

- 6A：Toast manager（add/close/update/promise、队列、timeout、dedupe、anchored、swipe、aria-live）。
- 6B：Drawer（swipe、snap points、indent、non-modal、virtual keyboard、RTL）。
- 6C：台账全量更新，`kavo parity --strict` 0 planned / 0 partial；全量门禁、四浏览器、文档收尾。

## 全量矩阵

| Wave | Base UI 组件                                                                                                                                   |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | Checkbox、Checkbox Group、Switch、Radio Group、Toggle、Toggle Group、Fieldset、Form、Field（升级）                                             |
| 2    | Collapsible、Accordion、Separator、Avatar、Progress、Meter、Toolbar、Alert Dialog、Button（升级）、Input（升级）、Tabs（升级）、Dialog（升级） |
| 3    | Number Field、OTP Field、Slider、Scroll Area                                                                                                   |
| 4    | Popover、Tooltip、Preview Card                                                                                                                 |
| 5    | Menu、Context Menu、Menubar、Select、Combobox、Autocomplete、Navigation Menu                                                                   |
| 6    | Toast、Drawer                                                                                                                                  |

## 验收命令

每个组件：

```bash
pnpm vitest run packages/primitives/src/<id> packages/react/src/unstyled/<id> packages/react/src/components/<id>
pnpm exec playwright test tests/browser/<id>.spec.ts
pnpm kavo validate --trace
pnpm kavo parity
```

每波：

```bash
pnpm tokens:build
pnpm knowledge:schemas
pnpm knowledge:build
pnpm typecheck
pnpm check
pnpm test
pnpm build
pnpm build-storybook:test
pnpm test:browser
pnpm kavo validate --trace
pnpm kavo parity
```

终局：

```bash
pnpm kavo parity --strict
pnpm test:browser:ci
```

## 风险

- 自研定位在 RTL/碰撞/滚动/缩放出错：先做 positioner 矩阵测试，不通过不进入浮层组件。
- Select/Combobox/Autocomplete 复杂度：拆 5A–5D，共享 collection/filter/typeahead。
- Drawer 手势与吸附点：pointer events 单测 + mobile-webkit。
- Toast 计时/StrictMode：store 单测 + fake timers + `page.clock`。
- 浏览器套件膨胀：控制 canonical story；必要时拆分 CI job。
- 台账漂移：`knowledge:build` 校验 + `kavo parity --strict`。
