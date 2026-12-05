# Wave 9A/9B — 组合阻塞修复 设计记录

- 日期：2026-12-05
- 状态：已批准
- 前置：Wave 8 完成；44 组件 beta、2 pattern experimental；`kavo validate --trace` 与
  `kavo parity --strict` 全绿
- 实施计划：[`docs/superpowers/plans/2026-12-05-composition-blockers.zh.md`](../plans/2026-12-05-composition-blockers.zh.md)
- 证据：[`docs/benchmarks/2026-12-04-consumer-first.zh.md`](../../benchmarks/2026-12-04-consumer-first.zh.md) §5

## 1. 意图与为什么

Wave 8 证明 Kavo 可以被仓库之外的代码消费：打包、安装、SSR、CLI 都成立；有 Kavo 知识的 agent
产出也更好。但它同时暴露了更严重的问题：**组件单独看是对的，放进真实组合就坏**。四个 P0 缺陷
（Select 在模态 Dialog 内不可用、`Field.Root required` 污染 label、`Form` 不关原生校验、
AlertDialog 缺布局部件）在 knowledge 与 package 两个条件里都被反复撞到。

这一步不新增组件，只回答一个问题：**Select / Field / Form / AlertDialog 能否在真实业务组合里一起用？**
只有这个问题解决，v0.2 的发布才不是把缺陷交给用户。

## 2. 现状证据

已核对代码：

- `SelectPopup` 只用 `usePopup` 在 `document` 上监听 Escape/pointerdown，从不 `useLayer`；
  Dialog 是唯一注册的 layer。
- token 中 `--kavo-z-popover: 1050`、`--kavo-z-modal: 1200`；listbox 即使不关弹窗也会画在
  backdrop 之下。
- `useFocusScope` 的 effect 返回 `activate()` 的 cleanup（`suspend`），组件卸载时不会调用
  `deactivate`，所以 Select 立即卸载 popup 时焦点不会还回 trigger。
- `Field.Label` 在 styled 层把 `<span aria-hidden>*</span>` 写进 label，`textContent` 变成
  `Name*`。
- `FormRoot` 从不设置 `noValidate`；`type="email"`/`required` 会在 submit 前拦截。
- `AlertDialog` 只有 Root/Trigger/Portal/Backdrop/Viewport/Content/Title/Description/Close；
  story 用内联样式拼 footer。

已实测复现（Wave 8 报告）：T2 的 AlertDialog、T3 的 Form、T4 的 Select-in-Dialog、T1/T4 的
Select 无 label。T4 的 Playwright 复验显示 portal 进 `Dialog.Content` 后 listbox 被裁切、
`elementFromPoint` 命中的是 backdrop。

## 3. 备选与取舍

### A. 修 9A + 耦合的 9B（选择）

- 内容：四个 P0 + Select.Trigger 接 Field、焦点恢复、类型导出、关闭时序文档。
- 优点：证据最强；改动集中在四个组件；直接决定业务页面能否落地。
- 代价：需要同时动契约、styled 层、样式、story、manifest 与浏览器回归。

### B. 先做 9C：guide/recipe 随 knowledge 发布

- 优点：补上 agent 最缺的组合知识。
- 不选的原因：知识解决"会不会用"，解决不了"照做也会坏"。先修产品，再把修好的用法写成 guideline。

### C. 先做 9D：发布 v0.2

- 优点：外部可用性的最后一道门。
- 不选的原因：Select-in-Dialog、Form 原生校验是"用了就坏"的级别；发布后修复成本更高。

### D. 9E：stable 与人工 VoiceOver

- 不选的原因：需要人工时间，且组合语义还可能因本轮修复返工。

### E. 顺带修 Combobox/Popover 的同类 layer 问题

- 不选的原因：同根因，但本轮没有实测证据；一次改三个浮层会放大回归面。记录为下一轮候选。

## 4. 决策

### 4.1 Select 在模态 Dialog 内

- `SelectPopup` 注册 `useLayer`，不再用 `usePopup`。layer 负责 Escape 与 outside press；
  popup 自己的键盘处理保留，Escape 时先 `preventDefault`，layer 不再动 Dialog。
- `.kavo-select-positioner` 的 z-index 提到 `calc(var(--kavo-z-modal) + 2)`，保证 listbox 在
  dialog content 之上；toast/tooltip 仍在更高层。
- 焦点恢复照 `Menu` 的 `focusAfterClose` 模式：选中、Enter、Escape 后把焦点还给 trigger；
  outside press 不强制。
- 文档明确：不要 `Select.Portal container={Dialog.Content}`。

### 4.2 Field 必填星号

保留 `kavo-field-required` 的 aria-hidden span，但 DOM 文本为空；`*` 由 CSS `::before` 生成。
label 的文本恰好是 label 文本，屏幕阅读器仍不播报星号。

### 4.3 Form 与原生校验

`FormRoot` 默认 `noValidate = Boolean(onFormSubmit)`；显式 `noValidate={false}` 保留原生校验。
没有自定义提交时行为不变。`noValidate` 放进 `getFormRootProps` 契约。

### 4.4 AlertDialog 布局部件与尺寸

styled 层新增 `Header`/`Footer`（复用 Dialog 的部件）与 `Content.size`（默认 `sm`，输出
`data-size`）。宽度用 `dialog.width.sm/md/lg` token 显式写三档，story 改用部件、删掉内联样式。

### 4.5 Select 与 Field/Form 集成

- 契约接受可选 field：trigger 使用 field 的 controlId、`aria-required`/`aria-invalid`/
  `aria-describedby`、field disabled，并输出 `data-value`。
- `readControlValue` 在 FormData 之后回退读 `data-value`；`focusFirstControl` 回退聚焦 trigger。
- Select.Root 新增 `name`（缺省取 Field.Root 的 name），内部 hidden input 让 FormData 带上值。
- value 变化时向 hidden input 派发冒泡 `change`，复用 Field.Root 已有的 change 监听，完成
  dirty/filled/清错/onChange 校验；不新增 Field context API。
- core 新增 `isNodeInLayerAbove(target, container)`；Field 的 focusout 在焦点进入"不包含自己的
  已注册 layer"时忽略，避免一打开 listbox 就触发 onBlur 校验。Dialog 祖先 layer 不受影响。

### 4.6 类型与文档

- `@kavo-ui/react` 导出 `FormValues`/`FormErrors`。
- Dialog guide 写清关闭是异步的：presence + exit animation，等 `onOpenChangeComplete(false)`。

## 5. 目标与非目标

**目标**

- 四个 P0 各有 jsdom 单测 + 真实浏览器回归。
- Select 放进 Field/Form 后 label、ARIA、validate、FormData、清错都成立。
- manifest/guide/parity 与实现同步；全部门禁绿。

**非目标**

- 不发 npm、不做 MCP/registry、不升 stable、不新增组件或 token。
- 不改 Combobox/Popover/Drawer 的 layer；不改 Select 多选/异步过滤。
- 不重跑 agent benchmark。

## 6. 公开 API 变化

- 新增：`Select.Root.name`、`AlertDialog.Header`、`AlertDialog.Footer`、`AlertDialog.Content.size`、
  `FormValues`/`FormErrors` 导出、`getSelectTriggerProps` 第三参、`getFormRootProps.noValidate`、
  `isNodeInLayerAbove`。
- 行为变化：required 星号不再进入 label 文本；`onFormSubmit` 隐式 `noValidate`；Select 注册
  layer 并还焦点；Select.Trigger 跟随 Field id/ARIA。
- 无破坏性变更；所有组件保持 beta。

## 7. 风险与限制

- 静态 z-index band 是取舍：先打开 listbox、后打开 Dialog 时 listbox 仍在上层。modal 打开后背景
  inert，实际不可交互；记录为已知限制，不在本轮做动态 layer z-index。
- `noValidate` 默认值可能让依赖原生校验的调用方行为变化；用显式 `false` opt-out，并在 guide 写明。
- `data-value` 把空字符串视为无值；Select 选项值为空字符串是边界情况。
- 受控 `open` 被父组件关闭时不强制还焦点（非用户手势），与 Menu 一致。
- 本轮不覆盖 Combobox/Popover 在 modal 内的同类问题，记录为下一轮候选。
