# Kavo Interaction Runtime RFC v0.1

## 1. 目标

在不重写浏览器平台的前提下，为 Kavo 组件提供一致、可测试的交互基础设施：

- 受控/非受控状态一致。
- 事件组合顺序一致。
- Ref、ID、SSR 行为一致。
- 焦点进入、焦点陷阱、焦点恢复一致。
- 弹层层级、Escape、Outside Press、inert、scroll lock 一致。
- 复合组件的方向键导航一致。

Runtime 是内部实现；公共契约在 `@kavo-ui/primitives` 和 `@kavo-ui/react`。

## 2. 不变量

1. 受控模式下内部状态不写入；只调用 `onChange`。
2. 用户事件处理器先执行；`defaultPrevented` 后内部处理器默认不再执行。
3. 弹层只有最顶层响应 Escape 和 Outside Press；关闭一层不影响下层。
4. Modal 打开时背景 `inert`，页面滚动锁定按引用计数。
5. 关闭 Modal 时焦点回到触发元素；恢复发生在 inert 清理之后。
6. SSR 不访问 `document`；Portal 仅在客户端挂载后渲染。
7. 无动画或 `prefers-reduced-motion` 时，退出动画立即完成。
8. Tabs 的 roving tabIndex 只有一个 0；其余为 -1。

## 3. 模块契约

### State — `useControllableState`

```ts
const [value, setValue] = useControllableState({
  value,
  defaultValue,
  onChange,
  name: 'Dialog',
});
```

- `setValue` 在受控/非受控切换时保持稳定。
- 支持函数式更新；基于最新内部状态。
- 相同值不触发 `onChange`。
- dev 下切换 controlled/uncontrolled 会 warn。

### Events — `composeEventHandlers`

```ts
composeEventHandlers(theirHandler, ourHandler, { checkForDefaultPrevented: true });
```

- 先用户后内部。
- 用户 `preventDefault()` 后，内部处理器默认跳过。
- 用于所有可组合的 onClick/onKeyDown/onFocus。

### Refs / ID

- `mergeRefs` 同时支持 callback ref 和 object ref；卸载时写入 null。
- `useStableId` 用 React `useId`，去掉冒号，保证 SSR 稳定与 CSS 选择器友好。

### Focus — `useFocusScope`

- active 时保存 `document.activeElement`。
- 聚焦 `initialFocusRef`、第一个可聚焦元素，或容器本身（设置 `tabIndex=-1`）。
- Tab/Shift+Tab 在容器内循环；无焦点元素时阻止逃逸。
- active=false 后通过 microtask 恢复焦点，等待 Layer 清理 inert。
- StrictMode 下不重复保存/恢复。

### Layer — `LayerManager` + `useLayer`

- `registerLayer` 维护栈，只有栈顶处理 dismiss。
- Escape：栈顶且 `closeOnEscape !== false` 才关闭；`onEscapeKeyDown` 可 preventDefault。
- Outside Press：目标在 content 内或 trigger 内时忽略；`onPointerDownOutside` 可 preventDefault。
- 点击 trigger 不触发 outside close，避免 pointerdown + click 的双重 toggle。
- Modal 层增加 modalCount；第一个 modal 应用背景 inert，最后一个移除；scroll lock 同步引用计数。
- 嵌套 Dialog 共享 portal root；父 Dialog 保持打开。

### Portal

- 单例 `[data-kavo-portal-root]`，挂在 body 末尾。
- SSR 返回 null；客户端 mount 后 `createPortal`。
- 主题变量放在全局作用域，保证 Portal 继承。

### Scroll lock

- 引用计数；记录/恢复 html/body 的 overflow 与 body padding。
- 关闭一层不影响另一层。
- 测试会验证 unbalanced unlock 不破坏状态。

### Presence

- 监听 `animationend`/`transitionend`；计算动画时长，超时兜底。
- 无动画或 reduced motion 时下一帧完成。
- 子元素冒泡的 animationend 不触发完成。

### Collection / Roving focus

- `getCollectionItems` 在交互时从 DOM 读取，支持动态增删。
- `useRovingFocus` 处理方向键/Home/End、disabled 跳过、循环、RTL。
- 自动/手动激活由组件决定：Tabs automatic 在 focus 时选中，manual 等待 Enter/Space。

## 4. Dialog 生命周期

```text
open=true
  Root: present=true
  Content: register layer -> lock scroll -> inert background -> focus initial
open=false
  Content: data-state=closed -> usePresence 等待退出动画
  FocusScope: 立即安排焦点恢复（microtask）
  Layer: unregister -> unlock scroll -> release inert (最后一个 modal)
  Presence: onExitComplete -> Root present=false -> Portal 卸载
```

注意：

- 退出动画期间 Content 仍挂载，但 Layer 已注销；背景可交互，焦点已恢复。
- 关闭时焦点恢复先于动画结束，符合用户预期。
- 嵌套时只注销顶层。

## 5. 测试契约

| 模块         | 必测                                                                  |
| ------------ | --------------------------------------------------------------------- |
| State        | controlled/uncontrolled、函数式更新、相同值、setter 稳定              |
| Events       | 顺序、preventDefault、缺失 handler                                    |
| Refs/ID      | object/callback ref、卸载清理、SSR id 稳定                            |
| Focus        | 初始焦点、Tab 循环、Shift+Tab、恢复、无可聚焦元素                     |
| Layer        | 顶层 Escape/Outside、trigger 忽略、配置关闭、嵌套、inert、scroll lock |
| Presence     | 无动画、animationend、子元素冒泡、reduced motion                      |
| Roving focus | 方向键、Home/End、disabled、循环、RTL、vertical                       |
| Browser      | 真实焦点陷阱、inert、Portal、scroll lock、嵌套                        |

## 6. 明确不做

- registration-based Collection、Typeahead、Floating UI positioning。
- 完整 DismissableLayer 泛化。
- 多框架 runtime **包装层**。kernel 本身已框架无关（见 `framework-strategy.zh.md`），但这里不提供
  Vue/Svelte 等适配器，也不为适配器预先抽象；有真实使用者时按同一契约新增绑定。

等 Menu/Select/Combobox 真正需要时再抽象，避免从 UI Kit 变成自研 React UI Framework。
