# Framework layering strategy (ADR 0001)

Date: 2026-12-02
Status: Accepted
Affected packages: `@kavo-ui/core`, `@kavo-ui/primitives`, `@kavo-ui/react`

## 1. Problem

A component library needs to be split into two layers:

1. **primitives** — unstyled; responsible for meeting all accessibility requirements.
2. **framework components** — the React and Vue rendering and styling layers.

Open question: should primitives be maintained as web components with Lit, or written once for
React and once for Vue?

## 2. Decision

Neither. primitives becomes a **framework-neutral contract layer**:

- `@kavo-ui/core` = a framework-neutral DOM behavior kernel (no React).
- `@kavo-ui/primitives` = the contract layer: pure `getXxxProps(state)` functions + DOM
  controllers, **renders no elements**, zero React, zero JSX.
- `@kavo-ui/react` = a very thin rendering binding (`./unstyled`) + the Ink & Cobalt style layer
  (main entry).
- `@kavo-ui/vue` = not built this round; the mount point is in §7.

Core judgment: **what must be shared across frameworks is not component code, it is the DOM
contract.** Component code is only a hundred-odd lines per framework; roles, ARIA relations, state
attributes and keyboard semantics are where the 46 `must` behaviors live, and copying that part
will drift.

## 3. Rejected options

### 3.1 Lit / web components as primitives

Rejected. The reasons are five constraints specific to this repository, not a claim that "web
components are bad."

| #   | Constraint                                               | Dependency in this repository                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| --- | -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **IDREFs cannot cross a shadow root**                    | `Field.Label` is a `<label htmlFor>`, `FieldError`/`FieldDescription` use `aria-describedby`, and `Tabs` uses `aria-controls`/`aria-labelledby`. Once Input becomes `<kavo-input>` and wraps `<input>` in a shadow root, an external label can never associate with it. See the [Chrome guide](https://developer.chrome.com/docs/modern-web-guidance/guides/html/accessible-web-components) and the [spec issue](https://github.com/DirectedEdges/specs/issues/486). |
| 2   | **The platform patch is unavailable**                    | The only thing that could solve it, `referenceTarget`, is currently [Chrome 152+, unsupported in Firefox and Safari](https://web-platform-dx.github.io/web-features-explorer/features/referencetarget/). `ElementInternals.ariaLabelledByElements` can only name the host itself and cannot solve part-to-part association or the form semantics of `<label for>`.                                                                                                   |
| 3   | **Native form semantics would have to be redone**        | Today Input is a real `<input>`, so `required`/`readOnly`/`FormData`/native validation/`v-model`/react-hook-form all come for free. A custom element would need a form-associated custom element + `setFormValue`/`setValidity`, which is the highest-risk area and the most prone to subtle errors, the opposite of the goal of "getting accessibility right".                                                                                                      |
| 4   | **Focus and layering would need a shadow-aware rewrite** | `focusable.ts`, `use-focus-scope`, `use-roving-focus` and `layer-manager` are based on `document.activeElement` and `querySelectorAll`. Under shadow DOM, `activeElement` returns the host and focusable queries become composed-tree traversals, which means proving the 8 invariants in [runtime RFC](./runtime-rfc.md) §2 all over again.                                                                                                                         |
| 5   | **The knowledge pipeline would need a second extractor** | `packages/knowledge/src/api.ts` extracts the API from `.tsx` with `react-docgen-typescript`. Lit would need a Custom Elements Manifest, and `ApiProp`'s props model does not line up with CEM's attributes/events model. At the same time Playwright's `getByRole`, `toMatchAriaSnapshot` and axe scans would all have to be rewritten under the shadow boundary, and those three are exactly the automated gates in `docs/quality/gates.md`.                        |

Counter-argument: Lit's only selling point is "write once, run across frameworks". The contract
layer takes that selling point over completely, without paying the five costs above. So in this
position Lit is a net negative.

Reservation: if a **framework-free distribution form** is wanted later (the agent emits HTML
directly), web components would become a reasonable layer. But that is a "distribution layer" that
should be generated from the same contract, not primitives itself.

### 3.2 Maintain React and Vue separately

Rejected.

- 46 `must` behaviors × 2 implementations × 2 test suites. `kavo validate --trace` can prove both
  cover them; it cannot prove the two are **consistent**.
- One space of difference in `data-state` is an a11y regression, and the trace is still all green.
- At 5 components the cost is still acceptable; v0.2 adds Checkbox, Select, Combobox, Popover and
  DropdownMenu, at which point the cost is about 3×.

### 3.3 Generate one framework's code from another

Rejected. Generated code is unreadable and an agent cannot reason from it; React hooks and Vue
composables have different mental models, so the generated result would violate both conventions at
once; and it conflicts with the "knowledge has a single source" model.

### 3.4 Keep the status quo (React only)

Rejected, but this one is an optional path. The reason: split cost grows linearly with component
count, so splitting now costs a third of splitting later; and after the change the intermediate
layer's net complexity goes down rather than up (primitives no longer carries React).

## 4. Target architecture

The package dependency graph stays the same; what changes is the nature of each package.

```text
tokens
core                     ← framework-neutral kernel
primitives ──> core      ← contract layer
react ───────> primitives, core
knowledge ───> (dev) react, primitives, core
cli ─────────> knowledge
storybook ───> tokens, react, primitives, knowledge
```

| Package                   | Responsibility                                                                                                                                              |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@kavo-ui/core`           | focusable queries, collection reading, event composition, focus trap, layer stack, scroll lock, presence, roving focus, id factory. Pure DOM, no framework. |
| `@kavo-ui/primitives`     | `contract.ts` per component: pure `getXxxProps(state)` functions returning roles, ARIA relations and `data-*`.                                              |
| `@kavo-ui/react/unstyled` | the React rendering binding: calls the prop getters, wires up the core controllers, holds React context and state.                                          |
| `@kavo-ui/react`          | the Ink & Cobalt style layer. The public API is exactly the same as before the change.                                                                      |

### 4.1 Contract layer API shape

State is owned by the adapter; the contract only maps it. The contract layer holds no reactive
state, does not subscribe and does not trigger re-renders.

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

Behavior is provided by core controllers; the adapter connects elements and events:

```ts
const roving = createRovingFocus({ orientation, dir, selector: '[role="tab"]' });
// React: onKeyDown={(event) => roving.handleKeyDown(event.nativeEvent, listRef.current)}
// Vue:   @keydown="roving.handleKeyDown($event, listEl)"
```

### 4.2 Rejected contract layer implementations

The "state machine + service + `connect()`" (Zag-style) approach was rejected: it requires the React
side to take over rendering with `useSyncExternalStore`, which means handling prop sync, SSR and
snapshot stability; the payoff only appears at four or more adapters. This round has a single
adapter, so it is over-engineering and also violates the restraint principle in
[PRODUCT.md](../../PRODUCT.md).

### 4.3 Safety net: the DOM does not change

The DOM produced by the change is exactly the same as before: the same `role`, the same `aria-*`,
the same `data-*`, the same classes. So the 227 Playwright tests, 31 axe scans, 3 ARIA snapshots and
all component CSS need no changes. If any browser test turns red, the contract is wrong.

## 5. Migration impact

### 5.1 Breaking changes

1. **`@kavo-ui/primitives` is no longer a React component library.** Places that used
   `import { Button } from '@kavo-ui/primitives'` now use `@kavo-ui/react/unstyled`. Every package
   is `private: true` and unpublished on npm, so this is affordable; but `AGENTS.md`, `PRODUCT.md`,
   `README.md` and the skill must be updated together, or later agents will write wrong code against
   the old docs.
2. **`@kavo-ui/core` no longer exports React hooks.** core is an internal package; the React-side
   wrappers moved to `packages/react/src/runtime/` and are not exposed publicly.

No runtime API changes, no CSS changes, no component behavior changes.

### 5.2 Test layering

| Layer    | Contents                                                                                           | Location                                      |
| -------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| kernel   | focus trap, roving, layer stack, presence, id factory; imports no framework                        | `packages/core/src/**/*.test.ts`              |
| contract | props assertions across the state matrix × part, carrying the `testIds` of the 46 `must` behaviors | `packages/primitives/src/**/contract.test.ts` |
| adapter  | rendering, ref forwarding, context, event composition order                                        | `packages/react/src/**/*.test.tsx`            |
| browser  | unchanged. Real DOM, no shadow boundary                                                            | `tests/browser/**`                            |

The contract tests are the main output of this change: they turn "accessibility requirements" from
prose into executable data, and the same state matrix can be reused directly when Vue lands.

## 6. Constraints

- The contract layer does not read module-level `window`/`document` state, which keeps it SSR-safe.
- The contract layer does not generate ids; it only receives `baseId`. The adapter passes in the
  framework's `useId()` result (with colons stripped).
- Event handlers in prop getters always use the `EventLike` signature; the adapter is responsible
  for unwrapping framework events into native events.
- Every contract module must have a matching `contract.test.ts` and be registered in the manifest's
  `verification.testFiles`.

## 7. Vue mount point (not executed this round)

Execute once Vue has real users; this is expected to add `packages/vue`:

1. `src/runtime/` — Vue composables such as `useControllableState`, mirroring the existing React
   hooks.
2. `src/unstyled/` — rendered with the same set of prop getters and the same core controllers;
   state uses `ref`/`shallowRef`.
3. `src/components/` — the style layer, reusing `packages/tokens` and the same CSS conventions.
4. Tests: kernel and contract tests need zero changes; adapter tests are rewritten from the React
   version.
5. Knowledge: `implementation` changes from a single value to a per-framework map, and the schema
   changes at that point.

No speculative abstraction is written before then. The boundary between the contract layer and the
kernel already supports that mount point.
