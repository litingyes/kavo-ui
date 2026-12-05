# Wave 9A/9B — 组合阻塞修复 实施计划

- 日期：2026-12-05
- 状态：已完成
- 设计记录：[`docs/superpowers/specs/2026-12-05-composition-blockers-design.zh.md`](../specs/2026-12-05-composition-blockers-design.zh.md)
- 前置：Wave 8 完成；44 组件 beta、2 pattern experimental
- 证据：[`docs/benchmarks/2026-12-04-consumer-first.zh.md`](../../benchmarks/2026-12-04-consumer-first.zh.md) §5

结果：四个 P0 与 Select/Field/Form 集成都已落地；`select.layer`、`field.required-indicator-hidden`、
`form.no-validate`、`alert-dialog.size` 各有真实浏览器回归；全部门禁与 consumer 路径通过。

## 目标

修掉 Wave 8 实测中的四个 P0 组合缺陷，并完成让 Select 真正可用于 Field/Form 的 P1 收口；
不新增组件、不发布、不升 stable。

## 全局约束

- 不新增依赖、不改 token 值、不改 knowledge schema。
- 无障碍属性只从 primitives 契约输出；样式钩子来自契约或 styled 层。
- manifest、guide、story、test 与代码同一提交更新。
- Conventional Commits，一个逻辑一个提交；不推送。

## 任务

### Task 1 — Field 必填星号（P0）

**Files:** `packages/react/src/components/field/field.tsx`、`styles/field.css`、
`components/field/field.test.tsx`、`components/field/component.json`、`guide.mdx`、
`tests/browser/field.spec.ts`。

- [x] 星号 span 不再包含文本，`::before { content: '*' }` 生成。
- [x] 单测改用 `getByLabelText('Email')` 精确查询，断言 marker 无文本。
- [x] 浏览器测试断言 required story 的可访问名精确、`::before` 内容为 `*`。
- [x] 更新 `field.required-indicator-hidden` 描述与 guide。

### Task 2 — Form 原生校验与类型导出（P0/P1）

**Files:** `packages/primitives/src/form/contract.ts` + test、
`packages/react/src/unstyled/form/form.tsx` + test、`components/form/{form,index}.tsx`、
`components/form/form.stories.tsx`、`src/index.ts`、`component.json`、`guide.mdx`、
`tests/browser/form.spec.ts`。

- [x] `getFormRootProps` 输出 `noValidate`。
- [x] `FormRoot` 默认 `noValidate = Boolean(onFormSubmit)`，显式 false 可覆盖。
- [x] 新增 `NativeValidation` story + 浏览器回归（自定义错误出现、`novalidate` 存在）。
- [x] 导出 `FormValues`/`FormErrors`；新增 `form.no-validate` 行为。

### Task 3 — AlertDialog Header/Footer/size（P0）

**Files:** `packages/react/src/components/alert-dialog/alert-dialog.tsx` + index + stories + test、
`styles/alert-dialog.css`、`component.json`、`guide.mdx`、`parity/base-ui.json`、
`tests/browser/alert-dialog.spec.ts`。

- [x] `Header`/`Footer` 复用 Dialog 部件；`Content.size` 默认 `sm` 并输出 `data-size`。
- [x] CSS 用 `dialog.width.*` token 写三档宽度。
- [x] story 改用 Header/Footer，删掉内联样式；新增 `Large`。
- [x] 单测覆盖 size 与部件 class；浏览器覆盖 lg 宽度。
- [x] anatomy 增加 Header/Footer；新增 `alert-dialog.size` 行为。

### Task 4 — Select 在模态 Dialog 内（P0）

**Files:** `packages/react/src/unstyled/select/select.tsx` + test、
`components/select/select.stories.tsx`、`styles/select.css`、
`component.json`、`guide.mdx`、`parity/base-ui.json`、`tests/browser/select.spec.ts`。

- [x] `SelectPopup` 用 `useLayer`，escape 关闭并还焦点，outside press 只关 listbox。
- [x] `Select.Positioner` z-index 提到模态 band。
- [x] `focusAfterClose` 覆盖选中/Enter/Escape。
- [x] 新增 `InDialog` story + 浏览器回归（listbox 可见可点、Escape 只关 listbox、焦点回 trigger）。
- [x] 新增 `select.layer`、`select.focus-return` 行为。

### Task 5 — Select 与 Field/Form 集成（P1 + 补齐）

**Files:** `packages/primitives/src/select/contract.ts` + test、
`packages/core/src/layer/layer-manager.ts` + test、`packages/core/src/index.ts`、
`packages/react/src/unstyled/select/select.tsx` + test、`unstyled/field/field.tsx`、
`unstyled/field/field-value.ts`、`component.json`、`guide.mdx`。

- [x] `getSelectTriggerProps` 接受可选 field，输出 id/ARIA/`data-value`。
- [x] `readControlValue` 回退 `data-value`；`focusFirstControl` 回退 trigger。
- [x] `Select.Root` 新增 `name`，内部 hidden input；value 变化派发 `change`。
- [x] core 新增 `isNodeInLayerAbove`；Field focusout 忽略弹层焦点。
- [x] 新增 `select.field`、`select.form-value` 行为与测试（label、required/invalid/describedby、
      validate 读值、FormData、清错、onBlur 不被打开 listbox 触发）。

### Task 6 — 文档与证据收口

- [x] Dialog guide 增加关闭时序。
- [x] 重拍 alert-dialog light/dark 并更新 `visualReview`。
- [x] `docs/roadmap.zh.md` 标记 9A/9B 完成，补 Wave 9 历史与链接。

## 验收

1. 四个 P0 都有浏览器回归；Select 在 Dialog 内 listbox 中心点命中 listbox。
2. Field required 的精确 label 查询通过；星号不影响无障碍名。
3. Form 有 `onFormSubmit` 时显示自定义错误；无 handler 时保留原生校验。
4. AlertDialog 的 Header/Footer/size 可用；宽度符合 token。
5. Select + Field + Form 的 label、ARIA、validate、FormData、清错成立。
6. 全部门禁绿：`typecheck`、`check`、`test`、`test:browser`、`test:a11y`、
   `kavo validate --trace`、`kavo parity`、`pack:verify` 与 consumer 路径。

## 不做

- 9C（guide/recipe 随 knowledge 发布、Data Table 语义）、9D（发布 v0.2）、9E（stable）。
- Combobox/Popover 在 modal 内的同类 layer 问题（记录为下一轮）。
- 重跑 agent benchmark。
