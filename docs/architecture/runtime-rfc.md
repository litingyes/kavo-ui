# Kavo Interaction Runtime RFC v0.1

## 1. Goals

Provide consistent, testable interaction infrastructure for Kavo components without rewriting the
browser platform:

- Consistent controlled/uncontrolled state.
- Consistent event composition order.
- Consistent ref, id and SSR behavior.
- Consistent focus entry, focus trap and focus restore.
- Consistent overlay layering, Escape, Outside Press, inert and scroll lock.
- Consistent arrow-key navigation for composite components.

The Runtime is an internal implementation; the public contracts live in `@kavo-ui/primitives` and
`@kavo-ui/react`.

## 2. Invariants

1. In controlled mode internal state is not written; only `onChange` is called.
2. User event handlers run first; after `defaultPrevented` the internal handler does not run by
   default.
3. Only the topmost overlay responds to Escape and Outside Press; closing one layer does not affect
   the layer below.
4. While a Modal is open the background is `inert`, and page scroll lock is reference-counted.
5. Closing a Modal returns focus to the trigger element; the restore happens after inert cleanup.
6. SSR does not access `document`; the Portal renders only after client mount.
7. With no animation, or under `prefers-reduced-motion`, the exit animation completes immediately.
8. For Tabs roving tabIndex exactly one is 0; the rest are -1.

## 3. Module contracts

### State — `useControllableState`

```ts
const [value, setValue] = useControllableState({
  value,
  defaultValue,
  onChange,
  name: 'Dialog',
});
```

- `setValue` stays stable across controlled/uncontrolled switches.
- Functional updates are supported, based on the latest internal state.
- The same value does not trigger `onChange`.
- Switching between controlled and uncontrolled warns in dev.

### Events — `composeEventHandlers`

```ts
composeEventHandlers(theirHandler, ourHandler, { checkForDefaultPrevented: true });
```

- User first, then internal.
- After the user calls `preventDefault()`, the internal handler is skipped by default.
- Used for every composable onClick/onKeyDown/onFocus.

### Refs / ID

- `mergeRefs` supports both callback refs and object refs; it writes null on unmount.
- `useStableId` uses React `useId` with colons stripped, keeping SSR stable and CSS-selector
  friendly.

### Focus — `useFocusScope`

- When active, it saves `document.activeElement`.
- It focuses `initialFocusRef`, the first focusable element, or the container itself (setting
  `tabIndex=-1`).
- Tab/Shift+Tab cycle within the container; with no focusable element, escape is prevented.
- After active=false it restores focus via a microtask, waiting for the Layer to clear inert.
- Under StrictMode it does not save/restore twice.

### Layer — `LayerManager` + `useLayer`

- `registerLayer` maintains the stack; only the top of the stack handles dismiss.
- Escape: closes only at the top of the stack and when `closeOnEscape !== false`;
  `onEscapeKeyDown` can preventDefault.
- Outside Press: ignored when the target is inside the content or inside the trigger;
  `onPointerDownOutside` can preventDefault.
- Clicking the trigger does not trigger an outside close, avoiding a double toggle from
  pointerdown + click.
- Modal layers increase modalCount; the first modal applies background inert and the last one
  removes it; scroll lock keeps the same reference count.
- Nested Dialogs share the portal root; the parent Dialog stays open.

### Portal

- A single `[data-kavo-portal-root]`, appended at the end of body.
- SSR returns null; after client mount it uses `createPortal`.
- Theme variables live in the global scope so the Portal inherits them.

### Scroll lock

- Reference-counted; records/restores the overflow of html/body and the body padding.
- Closing one layer does not affect another.
- Tests verify that an unbalanced unlock does not break state.

### Presence

- Listens for `animationend`/`transitionend`; computes the animation duration and falls back to a
  timeout.
- With no animation, or under reduced motion, it completes on the next frame.
- An animationend bubbling from a child does not complete it.

### Collection / Roving focus

- `getCollectionItems` reads from the DOM at interaction time, supporting dynamic add/remove.
- `useRovingFocus` handles arrow keys/Home/End, skipping disabled items, looping and RTL.
- Automatic/manual activation is decided by the component: Tabs automatic selects on focus, manual
  waits for Enter/Space.

## 4. Dialog lifecycle

```text
open=true
  Root: present=true
  Content: register layer -> lock scroll -> inert background -> focus initial
open=false
  Content: data-state=closed -> usePresence waits for the exit animation
  FocusScope: schedules focus restore immediately (microtask)
  Layer: unregister -> unlock scroll -> release inert (last modal)
  Presence: onExitComplete -> Root present=false -> Portal unmounts
```

Notes:

- During the exit animation Content is still mounted, but the Layer is already unregistered; the
  background is interactive and focus is already restored.
- On close, focus restore happens before the animation ends, which matches user expectations.
- When nested, only the top layer unregisters.

## 5. Test contracts

| Module       | Required tests                                                                             |
| ------------ | ------------------------------------------------------------------------------------------ |
| State        | controlled/uncontrolled, functional updates, same value, stable setter                     |
| Events       | order, preventDefault, missing handler                                                     |
| Refs/ID      | object/callback ref, unmount cleanup, stable SSR id                                        |
| Focus        | initial focus, Tab cycling, Shift+Tab, restore, no focusable element                       |
| Layer        | top-layer Escape/Outside, trigger ignored, configurable close, nesting, inert, scroll lock |
| Presence     | no animation, animationend, child bubbling, reduced motion                                 |
| Roving focus | arrow keys, Home/End, disabled, looping, RTL, vertical                                     |
| Browser      | real focus trap, inert, Portal, scroll lock, nesting                                       |

## 6. Explicit non-goals

- registration-based Collection, Typeahead, Floating UI positioning.
- Full DismissableLayer generalization.
- A multi-framework runtime **wrapper layer**. The kernel itself is already framework-neutral (see
  `framework-strategy.md`), but no Vue/Svelte adapters are provided here, and no abstraction is
  prepared in advance for adapters; when there are real users, bindings are added against the same
  contract.

Abstract it when Menu/Select/Combobox actually need it, to avoid turning a UI Kit into a self-built
React UI Framework.
