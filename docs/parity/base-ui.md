# Base UI scenario parity (ADR 0002)

- Date: 2026-12-02
- Status: Approved, executed in waves
- Scope: `@kavo-ui/core`, `@kavo-ui/primitives`, `@kavo-ui/react`, `@kavo-ui/knowledge`,
  `@kavo-ui/cli`
- Upstream snapshot: Base UI 1.9.0, `https://base-ui.com/llms.txt`, 2026-12-02

## 1. Problem

Kavo's v0.1 pilot delivered only five components: Button, Field, Input, Tabs and Dialog. Base UI
currently covers **37 components + 4 utilities** (previously misstated as 35, which missed Alert
Dialog, Checkbox Group and others). The gap is not just the component count: form state, overlay
positioning, collection navigation, and gesture and feedback capabilities have never appeared in
Kavo's contract layer.

## 2. Decision

**Choose scenario parity, not API cloning, and do not wrap Base UI.**

- Cover the roles, ARIA relations, keyboard semantics, controlled/uncontrolled behavior, form
  integration, composition scenarios and edge cases of Base UI components.
- Keep Kavo's compound parts, native-first approach, `data-*` contract and token visuals.
- Do not introduce `@base-ui/react` / Floating UI / React Aria runtime dependencies; the kernel is
  self-built in `@kavo-ui/core`.
- Do not introduce `asChild` / `render` / polymorphic APIs; cover the same scenario with explicit
  parts.
- Base UI is only a reference implementation and acceptance checklist, not a runtime or test
  dependency.

Rejected options:

1. **Wrap Base UI**: fastest, but the public API, behavior and release cadence would be controlled
   by upstream, overturning the v0.1 contract-layer decision.
2. **Copy the Base UI API component by component**: the `render` prop and `Handle` object conflict
   with Kavo's native-first/explicit-part model; an API an agent learns would drift between the two
   systems.
3. **Do only a documentation mapping**: it cannot prove behavior and cannot provide an executable
   acceptance surface for later components.

## 3. Coverage ledger

Single source of truth: `packages/knowledge/parity/base-ui.json`.

Each record contains:

| Field               | Meaning                                                          |
| ------------------- | ---------------------------------------------------------------- |
| `id` / `name`       | upstream component id and name                                   |
| `category`          | Kavo component category                                          |
| `status`            | `covered` / `partial` / `planned` / `excluded`                   |
| `wave`              | 0–6, the delivery wave; null for `excluded`                      |
| `kavo`              | the matching Kavo component id                                   |
| `parts`             | upstream part → Kavo part mapping; null when unmappable          |
| `excludedParts`     | replaced parts and the reason                                    |
| `scenarios`         | the list of scenarios that must be covered                       |
| `gaps`              | the concrete gaps when `partial`                                 |
| `excludedScenarios` | deliberately replaced/excluded scenarios and the reason          |
| `notes` / `reason`  | implementation notes or the reason for excluding the whole entry |

Validation rules:

- Exactly 37 components and 4 utilities; ids are unique.
- `covered` must have no `gaps`; `partial` must have `gaps`; `excluded` must have a `reason`.
- `covered` / `partial` entries must point `kavo` at a real manifest; `planned` / `excluded` must
  not.
- Every Kavo component must appear in the ledger or in `extensions`.
- `excludedParts` must map to null in `parts`.

Commands:

```bash
pnpm kavo parity
pnpm kavo parity --missing
pnpm kavo parity --wave 4
pnpm kavo parity --strict
```

## 4. Waves

| Wave | Contents                                                                                                       |
| ---- | -------------------------------------------------------------------------------------------------------------- |
| 0    | ledger/schema/CLI/Storybook/docs + DirectionProvider                                                           |
| 1    | Field/Form/Fieldset + Checkbox/CheckboxGroup/Switch/RadioGroup/Toggle/ToggleGroup                              |
| 2    | Collapsible/Accordion/Separator/Avatar/Progress/Meter/Toolbar/AlertDialog + Button/Input/Tabs/Dialog alignment |
| 3    | NumberField/OTPField/Slider/ScrollArea                                                                         |
| 4    | positioner/popup/hover kernel + Popover/Tooltip/PreviewCard                                                    |
| 5    | collection kernel + Menu/ContextMenu/Menubar/Select/Combobox/Autocomplete/NavigationMenu                       |
| 6    | Toast/Drawer + final audit                                                                                     |

Each wave must be all green before the next one starts; components stay `experimental` until the
gate and become `beta` after it. stable still requires manual VoiceOver evidence, which this plan
does not cover.

### Wave 5–6 implementation results (2026-12-02)

All 37 components are `covered`, but what `covered` precisely means is: the parts/scenarios
**in scope** are covered. The following capabilities were deliberately excluded from v0.1 scope
after review and are recorded item by item in the ledger's `excludedParts` / `excludedScenarios`:

- Menu / ContextMenu: top-level hover open, backdrop, arrow, viewport, detached trigger.
- Select: multi-select/object values, typeahead, modal scroll lock, scroll arrows,
  alignItemWithTrigger.
- Combobox / Autocomplete: multi-select/chips, async, result limit, virtualized list, non-list
  `aria-autocomplete` modes.
- NavigationMenu: shared viewport, nested/inline submenus, collision-aware placement.
- Toast: priority/limit, anchored toast, swipe, stacking/varying heights.
- Drawer: swipe, snap points, nested/indent, non-modal, virtual keyboard.

These exclusions are not leftover gaps but v0.1 product boundaries; when they are needed, the
ledger and scope must change first, then the implementation, never a silent bypass.

### 2026-12-03 increment: Menu submenus

`Menu`, `ContextMenu` and `Menubar` now support `SubmenuRoot` / `SubmenuTrigger`: ARIA relations,
ArrowRight/ArrowLeft, single-level Escape close, `closeParentOnEsc`, hover open and close,
mutually exclusive sibling submenus, closing the whole tree on outside click, focus restore, RTL and
three-level nesting all have unit / browser / axe / ARIA evidence. The submenu parts and scenarios
for these three ledger entries have been moved out of the exclusions; top-level hover open is still
out of v0.1 scope.

### 2026-12-03 increment: Toast manager

Toast now supports `update(id, patch)`, `promise(promise, { loading, success, error })`, upsert
dedupe by `id`, and pausing auto-close on hover/focus (keeping the remaining time). `duration: 0`
stays persistent; the loading phase of a promise is persistent, and after it settles the toast
closes by the success/error duration or 5000ms. The ledger's manager update/promise, dedupe and
pause exclusions have been removed; queue limit/priority, anchored, swipe and stacking are still
excluded.

## 5. API principles

1. Compound parts, explicit composition.
2. Native first: Checkbox/Switch/Radio/Input use real form controls.
3. Consistent controlled naming: `value/defaultValue/onValueChange`,
   `checked/defaultChecked/onCheckedChange`, `open/defaultOpen/onOpenChange`,
   `pressed/defaultPressed/onPressedChange`.
4. ARIA and keyboard semantics are written only in `packages/primitives/src/<id>/contract.ts`.
5. Stable `data-*`: `data-state`, `data-disabled`, `data-invalid`, `data-orientation` and so on;
   overlays add `data-side`, `data-align`, `data-starting-style`, `data-ending-style`.
6. Tokens are the only visual source.
7. SSR-safe; overlays position only after mount.
8. Additive only: the public API of existing components stays compatible.

## 6. Deliberate exclusions

| Exclusion                                         | Reason                                      | Alternative                                               |
| ------------------------------------------------- | ------------------------------------------- | --------------------------------------------------------- |
| `render` / `asChild` / `className` functions      | no polymorphic API                          | explicit part + native element                            |
| `Handle` object                                   | public API would be controlled by upstream  | `actionsRef` + `triggerId`                                |
| CSP Provider                                      | does not inject inline style/script         | none                                                      |
| `mergeProps` / `useRender`                        | internal event composition / no render prop | `composeEventHandlers`; explicit part                     |
| Render-prop children                              | no render prop                              | `format` / `getAriaValueText` / `match` / data attributes |
| Navigation nested submenus / Menu top-level hover | out of v0.1 scope                           | ledger `excludedScenarios`; Menu submenus are covered     |
| Combobox/Select multi-select and chips            | out of v0.1 scope                           | CheckboxGroup + custom composition                        |
| Toast queue priority/limit                        | out of v0.1 scope                           | current add/update/promise/close + duration               |
| Drawer swipe/snap/indent/non-modal                | out of v0.1 scope                           | modal Dialog side panel                                   |
| Tabs pre-hydration script                         | does not inject scripts                     | measure the indicator after mount                         |
| Tabs as links                                     | use links for page navigation               | native link / NavigationMenu                              |
| Built-in virtualization                           | no virtualization dependency                | `useFilteredItems` + consumer virtualizer                 |

## 7. Infrastructure

| Capability                                   | Location                               | Wave |
| -------------------------------------------- | -------------------------------------- | ---- |
| Direction                                    | `core/direction` + `DirectionProvider` | 0    |
| Field/Form state and validation              | `primitives/field` + React runtime     | 1    |
| Positioning / collision / arrow / autoUpdate | `core/position`                        | 4    |
| Popup dismissal / hover intent               | `core/layer` extension + React hooks   | 4    |
| Collection / roving focus                    | `core/roving-focus`, `core/collection` | 5    |
| Number / OTP / Slider / Scroll helpers       | `core/*`                               | 3    |
| Toast queue                                  | `react/unstyled/toast`                 | 6    |
| Drawer side swipe                            | not implemented (ledger exclusion)     | 6    |

## 8. Refresh the upstream snapshot

When the Base UI documentation changes:

1. Re-fetch `llms.txt` and the relevant component pages.
2. Update `library.snapshot` / `library.version` and the `components` / `utilities` arrays in a
   separate commit.
3. Update `BASE_UI_COMPONENT_COUNT` / `BASE_UI_UTILITY_COUNT` (if the counts change).
4. Run `pnpm knowledge:schemas`, `pnpm knowledge:build`, `pnpm test`, `pnpm kavo parity`.
5. State the upstream version and a change summary in the commit message; do not slip component
   implementation changes into the same commit.

## 9. Success criteria

- `pnpm kavo parity --strict`: 0 planned / 0 partial.
- All 37 components are `covered` or explicitly `excluded`; all 4 utilities have a conclusion.
- The full gate passes; every new component is beta.
- No Base UI/Floating UI runtime dependency; no hand-written ARIA in the framework layer.

## 10. Kavo extensions (outside parity)

Wave 7's new Card, Badge, Skeleton, Empty, Table, Pagination and Breadcrumb are not part of the
Base UI 1.9.0 snapshot. They are registered in the ledger's `extensions` array; `kavo parity` maps
manifests to the ledger by id, and `kavo validate` rejects any component that is unmapped.
`extensions` do not count toward the 37 covered items and do not change the `--strict` conclusion of
0 planned / 0 partial. When adding such a component, fill in `id`, `name` and a one-sentence
`reason` explaining why it is a Kavo-specific capability.
