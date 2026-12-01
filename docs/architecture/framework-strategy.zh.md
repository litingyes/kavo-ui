# 框架分层策略（ADR 0001）

日期：2026-12-02
状态：已接受
影响包：`@kavo-ui/core`、`@kavo-ui/primitives`、`@kavo-ui/react`

## 1. 问题

组件库需要分成两层：

1. **primitives** —— 无样式，负责满足全部可访问性要求。
2. **框架组件** —— React、Vue 各自的渲染与样式层。

待决问题：primitives 用 Lit 维护成 web component，还是 React / Vue 各写一遍？

## 2. 决策

两个都不选。primitives 做成**框架无关的契约层**：

- `@kavo-ui/core` = 框架无关的 DOM 行为 kernel（无 React）。
- `@kavo-ui/primitives` = 契约层：`getXxxProps(state)` 纯函数 + DOM 控制器，**不产出元素**，零 React、零 JSX。
- `@kavo-ui/react` = 极薄渲染绑定（`./unstyled`）+ Ink & Cobalt 样式层（主入口）。
- `@kavo-ui/vue` = 本轮不建；挂载点见 §7。

核心判断：**需要跨框架共享的不是组件代码，是 DOM 契约。** 组件代码每个框架只有一百多行；角色、ARIA 关系、状态属性、键盘语义才是 46 条 `must` 行为的所在，那部分复制一遍就会漂移。

## 3. 被否决的方案

### 3.1 Lit / web component 作为 primitives

否决。理由是五项具体到本仓库的约束，而不是"web component 不好"。

| #   | 约束                               | 本仓库的依赖点                                                                                                                                                                                                                                                                                                                                                                                                      |
| --- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **IDREF 不能跨 shadow root**       | `Field.Label` 是 `<label htmlFor>`，`FieldError`/`FieldDescription` 走 `aria-describedby`，`Tabs` 走 `aria-controls`/`aria-labelledby`。Input 变成 `<kavo-input>` 把 `<input>` 包进 shadow root 后，外部 label 永远关联不上。见 [Chrome 官方指南](https://developer.chrome.com/docs/modern-web-guidance/guides/html/accessible-web-components)与[规范问题记录](https://github.com/DirectedEdges/specs/issues/486)。 |
| 2   | **平台补丁不可用**                 | 唯一能解决它的 `referenceTarget` 目前只有 [Chrome 152+，Firefox / Safari 均不支持](https://web-platform-dx.github.io/web-features-explorer/features/referencetarget/)。`ElementInternals.ariaLabelledByElements` 只能命名 host 自身，解决不了 part 间关联与 `<label for>` 的表单语义。                                                                                                                              |
| 3   | **原生表单语义要重做**             | 现在 Input 是真实 `<input>`，`required`/`readOnly`/`FormData`/原生校验/`v-model`/react-hook-form 全部免费。自定义元素需要 form-associated custom element + `setFormValue`/`setValidity`，这是风险最高、最容易出微妙错误的地方，与"把可访问性做对"的目标相反。                                                                                                                                                       |
| 4   | **焦点与层级要 shadow-aware 重写** | `focusable.ts`、`use-focus-scope`、`use-roving-focus`、`layer-manager` 基于 `document.activeElement` 与 `querySelectorAll`。shadow DOM 下 `activeElement` 返回 host，可聚焦查询要改成 composed-tree 遍历，等于把 [runtime RFC](./runtime-rfc.zh.md) §2 的 8 条不变量重新证一遍。                                                                                                                                    |
| 5   | **知识管线要开第二套提取器**       | `packages/knowledge/src/api.ts` 用 `react-docgen-typescript` 从 `.tsx` 提 API。Lit 需要换成 Custom Elements Manifest，`ApiProp` 的 props 模型与 CEM 的 attributes/events 模型对不上。同时 Playwright 的 `getByRole`、`toMatchAriaSnapshot`、axe 扫描都要在 shadow boundary 下重写，而这三样正是 `docs/quality/gates.zh.md` 的自动门禁。                                                                             |

反向论证：Lit 唯一的卖点是"写一次跨框架"。该卖点被契约层完整拿走，且不必支付上述五项成本。因此在这个位置 Lit 是负收益。

保留意见：若将来要做**无框架发行形态**（Agent 直接输出 HTML），web component 会变成合理的一层。但那是"发行层"，应从同一份契约生成，不是 primitives 本身。

### 3.2 React 与 Vue 各维护一遍

否决。

- 46 条 `must` 行为 × 2 份实现 × 2 套测试。`kavo validate --trace` 能证明两份都覆盖了，证明不了两份**一致**。
- `data-state` 差一个空格就是一次 a11y 回归，而 trace 依然全绿。
- 现在 5 个组件成本尚可；v0.2 要加 Checkbox、Select、Combobox、Popover、DropdownMenu，届时成本约 3 倍。

### 3.3 从一种框架代码生成另一种

否决。生成的代码不可读，Agent 无法据此推理；React hooks 与 Vue composables 的心智模型不同，生成结果会同时违反两边的惯例；且与"知识只有一个来源"的模型冲突。

### 3.4 维持现状（仅 React）

否决，但这一条是可选路径。理由：拆分成本随组件数线性增长，现在拆是之后拆的三分之一；而且改造后中间层净复杂度不升反降（primitives 不再携带 React）。

## 4. 目标架构

包依赖图不变，变的是每个包的性质。

```text
tokens
core                     ← 框架无关 kernel
primitives ──> core      ← 契约层
react ───────> primitives, core
knowledge ───> (dev) react, primitives, core
cli ─────────> knowledge
storybook ───> tokens, react, primitives, knowledge
```

| 包                        | 职责                                                                                                      |
| ------------------------- | --------------------------------------------------------------------------------------------------------- |
| `@kavo-ui/core`           | 可聚焦查询、集合读取、事件组合、焦点陷阱、层栈、滚动锁、presence、roving focus、id 工厂。纯 DOM，无框架。 |
| `@kavo-ui/primitives`     | 每个组件的 `contract.ts`：`getXxxProps(state)` 纯函数，返回角色、ARIA 关系、`data-*`。                    |
| `@kavo-ui/react/unstyled` | React 渲染绑定：调用 prop getter，接上 core 控制器，持有 React context 与状态。                           |
| `@kavo-ui/react`          | Ink & Cobalt 样式层。公共 API 与改造前完全一致。                                                          |

### 4.1 契约层 API 形状

状态由适配器拥有，契约只做映射。契约层不持有响应式状态、不订阅、不触发重渲染。

```ts
// packages/primitives/src/tabs/contract.ts
export interface TabsState {
  value: string;
  orientation: 'horizontal' | 'vertical';
  dir: 'ltr' | 'rtl';
  baseId: string;
}

export function getTabsRootProps(state: TabsState): PartProps<'div'>;
export function getTabsListProps(state: TabsState): PartProps<'div'>;
export function getTabsTriggerProps(state: TabsState, value: string): PartProps<'button'>;
export function getTabsContentProps(state: TabsState, value: string): PartProps<'div'>;
```

行为由 core 控制器提供，适配器把元素和事件接上去：

```ts
const roving = createRovingFocus({ orientation, dir, selector: '[role="tab"]' });
// React: onKeyDown={(event) => roving.handleKeyDown(event.nativeEvent, listRef.current)}
// Vue:   @keydown="roving.handleKeyDown($event, listEl)"
```

### 4.2 被否决的契约层实现方式

"state machine + service + `connect()`"（Zag 式）方案被否决：它要求 React 侧用 `useSyncExternalStore` 接管渲染，需要处理 props 同步、SSR、快照稳定性；收益要到有四个以上适配器时才出现。本轮只有一个适配器，属于过度设计，也违背 [PRODUCT.md](../../PRODUCT.md) 的克制原则。

### 4.3 安全网：DOM 不变

改造产出的 DOM 与改造前完全一致：相同的 `role`、相同的 `aria-*`、相同的 `data-*`、相同的 class。因此 227 个 Playwright 测试、31 个 axe 扫描、3 个 ARIA snapshot 与全部组件 CSS 都不需要修改。任何浏览器测试变红，说明契约写错了。

## 5. 迁移影响

### 5.1 破坏性变更

1. **`@kavo-ui/primitives` 不再是 React 组件库。** 原先 `import { Button } from '@kavo-ui/primitives'` 的位置改为 `@kavo-ui/react/unstyled`。所有包均为 `private: true`、未发布 npm，因此可以承受；但 `AGENTS.md`、`PRODUCT.md`、`README.md` 与 skill 必须同步，否则后续 Agent 会照旧文档写错代码。
2. **`@kavo-ui/core` 不再导出 React hooks。** core 是 internal 包，React 侧包装搬到 `packages/react/src/runtime/`，不对外暴露。

无运行时 API 变更、无 CSS 变更、无组件行为变更。

### 5.2 测试分层

| 层     | 内容                                                          | 位置                                          |
| ------ | ------------------------------------------------------------- | --------------------------------------------- |
| kernel | 焦点陷阱、roving、层栈、presence、id 工厂；不 import 任何框架 | `packages/core/src/**/*.test.ts`              |
| 契约   | 状态矩阵 × part 的 props 断言，承接 46 条 `must` 的 `testIds` | `packages/primitives/src/**/contract.test.ts` |
| 适配器 | 渲染、ref 透传、context、事件组合顺序                         | `packages/react/src/**/*.test.tsx`            |
| 浏览器 | 不改。真实 DOM，无 shadow boundary                            | `tests/browser/**`                            |

契约测试是本次改造的主要产出：它把"可访问性要求"从散文变成可执行数据，同一份状态矩阵在 Vue 落地时可直接复用。

## 6. 约束

- 契约层不读取 `window`/`document` 的模块级状态，保证 SSR 安全。
- 契约层不生成 id，只接收 `baseId`；适配器传入框架的 `useId()` 结果（去掉冒号）。
- prop getter 的事件处理器一律使用 `EventLike` 签名，由适配器负责把框架事件解包成原生事件。
- 每个契约模块必须有对应的 `contract.test.ts`，并登记进 manifest 的 `verification.testFiles`。

## 7. Vue 挂载点（本轮不执行）

Vue 有真实使用者后再执行，预计新增 `packages/vue`：

1. `src/runtime/` —— Vue composables：`useControllableState` 等，对应现有 React hooks。
2. `src/unstyled/` —— 用同一批 prop getter 与同一批 core 控制器渲染；状态用 `ref`/`shallowRef`。
3. `src/components/` —— 样式层，复用 `packages/tokens` 与同一份 CSS 约定。
4. 测试：kernel 与契约测试零改动；适配器测试照 React 版本重写一份。
5. 知识：`implementation` 从单值改为按框架的 map，届时再改 schema。

在此之前不写任何投机性抽象。契约层与 kernel 的边界已足够支撑该挂载点。
