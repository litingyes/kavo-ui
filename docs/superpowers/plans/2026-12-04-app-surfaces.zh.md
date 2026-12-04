# Wave 7 — App Surfaces 与证据收口

- 日期：2026-12-04
- 状态：已完成
- 前置：Base UI Parity Program（Wave 0–6）已完成，37 组件 covered
- 验收：`pnpm kavo validate --trace`、`pnpm kavo parity --strict`、单元/浏览器/axe/视觉门禁

## 目标

Parity 解决了交互原语，但真实页面还缺展示与结构层。Wave 7 补齐 Card、Badge、Skeleton、Empty、
Table、Pagination、Breadcrumb，并用 Data Table pattern 验证它们可以组合成 CRUD 列表的基础。

同时修正一处证据不一致：9 个 experimental 组件已有 axe 用例，但 manifest 标记
`verification.a11y.axe: false`；confirmation pattern 的 must 行为没有 testId。

## 范围

### 7A 证据收口

- 9 个原 experimental 组件（autocomplete、combobox、context-menu、drawer、menu、menubar、
  navigation-menu、select、toast）补齐 dark axe 用例，修正 axe 元数据，通过 beta 门禁后提升为 beta。
- confirmation pattern 对齐 example 与 story；四个 must 行为映射到
  `tests/browser/dialog.spec.ts` 并补 description 断言。
- Checkbox 新增 `checkbox.accessible-name`：`aria-label` / `aria-labelledby` /
  `aria-describedby` 转发到原生 input，供表格选择等无可见标签场景使用。

### 7B 展示基础

- Card：Root/Header/Media/Title/Description/Content/Footer；outline/elevated/ghost；四档 padding。
- Badge：neutral/info/success/warning/danger；sm/md；可选装饰 dot。
- Skeleton：text/circle/rect；始终 aria-hidden；reduced-motion 停止脉冲。
- Empty：Root/Media/Title/Description/Actions；可选 `announce` → `role="status"`。

### 7C 数据与导航

- Table：Viewport（命名、可聚焦滚动区）/Root/Caption/Header/Body/Footer/Row/Head/Cell；
  受控排序 `aria-sort` + 原生 button；density/striped/stickyHeader/selected。
- Pagination：nav/list/item/link/ellipsis；current 渲染 `aria-current` span；href → anchor；
  disabled → disabled button。
- Breadcrumb：nav/ol/li/link/page/separator；当前页 `aria-current="page"`；分隔符 aria-hidden。

### 7D Data Table pattern

- 组合 Table + Pagination + Field/Input + Checkbox + Empty。
- 固定规则：筛选重置到第 1 页；页码钳制；全选只作用于当前页；空结果用 Empty + 清除筛选；
  状态输出在表格外播报；筛选时焦点留在输入框。

## 关键决策

- 不复制 Base UI 之外的组件到 parity 台账；在 `extensions` 中登记 id、name、reason。
- Table 排序/分页保持受控、展示层；数据重排由消费者或 Data Table pattern 负责。
- 当前页用不可聚焦的 span；`disabled` 优先于 `href`，渲染 disabled button。
- Empty 的 `announce` 默认关闭，只有筛选等页内变化才开启。
- Skeleton 背景使用 `border-subtle`，保证 light/dark 都可辨识。
- Badge 的状态文本使用新增的 `*-text-strong` 语义 token，满足 12px 文本 AA 对比度。
- 不改旧组件 CSS；visual capture 支持 `CAPTURE_COMPONENTS`，只重拍新组件，旧 review 保持有效。

## 构建备注

`@kavo-ui/primitives` 的 subpath 从 34 增至 41 后，`tsup` 的 DTS worker 在 Node 26 下触发
`ERR_WORKER_OUT_OF_MEMORY`。Wave 7 把 primitives 的声明构建改为
`tsup && tsc -p tsconfig.dts.json`：tsup 只产出 ESM，tsc 用 `rootDir: src` / `outDir: dist`
emit 声明；`paths: {}` 让 `@kavo-ui/core` 从已构建的 dist 解析，避免把 core 源码拉进 rootDir。
`pnpm build` 已通过。

## 证据

- 组件：44；pattern：2；全部组件 beta，pattern experimental。
- 新增 7 个 `<id>.visual.json` 与 14 张 light/dark 截图。
- 新增 `tests/browser/*.spec.ts` 7 个组件 spec + `data-table.spec.ts`。
- 新增 axe light/dark 用例、Table/Pagination/Breadcrumb ARIA snapshot、320px/forced-colors 检查。
- 修正 capture 的动画中间态：`page.screenshot({ animations: 'disabled' })`。

## 后续

- Settings Form、CRUD / User Management、Onboarding。
- Command palette、DatePicker/Calendar。
- parity 排除项：多选/chips、async、menu hover、drawer swipe/snap、toast priority/limit。
- 旧组件视觉观察项需要单独 polish 波次并重拍。
