# Base UI scenario parity and full coverage implementation plan

- Date: 2026-12-02
- Status: Approved
- Design record: `docs/parity/base-ui.md`
- Upstream snapshot: Base UI 1.9.0 (37 components + 4 utilities)

## Execution principles

- Execute wave by wave: Wave 0 → 6; enter the next wave only when the previous one is fully green.
- Scenario parity, not API cloning: keep compound parts, native-first and `data-*` contracts; do not
  add `asChild` / `render`.
- Contract before implementation: ARIA, keyboard and `data-*` live only in `packages/primitives`.
- Every component follows the existing 7-step flow: manifest → contract → unstyled → styled →
  stories/tests → browser → validate.
- Components are `experimental` before the wave gate and `beta` after it; never mark them stable.
- Do not push and do not publish; local Conventional Commits.

## Wave 0 — Parity ledger and governance

- [x] `packages/knowledge/parity/base-ui.json`: 37 + 4
- [x] Zod schema, JSON Schema, loader/validator
- [x] `kavo parity` (`--json` / `--missing` / `--wave` / `--strict`)
- [x] Storybook `Parity` page
- [x] `DirectionProvider` + `getDirection`
- [x] Design record `docs/parity/base-ui.md`
- [x] roadmap / PRODUCT / README / AGENTS / skill / architecture / quality docs
- [ ] Wave 0 full gates and commit

## Wave 1 — Form foundations and base controls

Components: Field (upgrade), Fieldset, Form, Checkbox, CheckboxGroup, Switch, RadioGroup, Toggle,
ToggleGroup.

Key capabilities:

- Field: `validate`, `validationMode`, `validationDebounceTime`, `actionsRef`, `Field.Control`,
  `Field.Item`, `Field.Validity`, dirty/touched/filled/focused.
- Form: `errors`, `onClearErrors`, `onFormSubmit`, focusing the first invalid control on submit.
- Controls: native input, controlled/uncontrolled, group/parent, form submission,
  disabled/readOnly/required.
- Tests: contract state matrix, React behavior, axe, ARIA snapshot, browser keyboard/forms.

Gate: `typecheck`, `check`, `test`, targeted Playwright, `kavo validate --trace`, `kavo parity`.

## Wave 2 — Disclosure, status display and existing component alignment

Components: Collapsible, Accordion, Separator, Avatar, Progress, Meter, Toolbar, AlertDialog;
Button, Input, Tabs and Dialog upgrades.

Key capabilities:

- Accordion/Collapsible: `keepMounted`, `hiddenUntilFound`, animation and arrow keys.
- Progress/Meter: `role=progressbar|meter`, `format`, `getAriaValueText`, indeterminate.
- Button: `focusableWhenDisabled`; `aria-busy` moves into the contract.
- Tabs: `Indicator`, `keepMounted`, `data-activation-direction`.
- Dialog: `Viewport`, `actionsRef`, `triggerId`, `onOpenChangeComplete`, `initialFocus/finalFocus`.
- AlertDialog: `role=alertdialog`, disable pointer dismissal, explicit initial focus.

## Wave 3 — Standalone complex controls

Components: NumberField, OTPField, Slider, ScrollArea.

Key capabilities:

- NumberField: format/parse, step, scrub, wheel, locale, `role=spinbutton`.
- OTPField: segmented input, paste, autofill, mask, normalize, autoSubmit.
- Slider: single/double thumb, step, vertical, RTL, thumb collision, `role=slider`.
- ScrollArea: two-way scrolling, overflow edge states, custom scrollbar, dragging, RTL.

## Wave 4 — Overlay foundations and simple overlays

Components: Popover, Tooltip, PreviewCard.

Kernel:

- `computePosition` / `autoUpdate` / arrow / virtual anchor / collision / RTL.
- layer manager extends dismiss reasons; hover intent; `usePopup`.
- Test matrix: 12 placements, four-edge collision, scroll/resize, RTL, reduced motion.

## Wave 5 — Menu / Listbox / Combobox / Navigation

> Implementation record (2026-12-02): the v0.1 scope delivers a single-value/filter baseline. 5B's
> multi-select, object values, scroll arrows and alignItemWithTrigger, 5C's chips/async/virtualization
> and 5D's shared viewport/nested submenus are not implemented; each is recorded in `base-ui.json`
> under `excludedParts` / `excludedScenarios`, and `covered` only means coverage of in-scope
> scenarios. Menu/Select typeahead is implemented through `core/collection/typeahead`.

Split into 5A–5D with independent gates:

- 5A: collection / typeahead / list navigation / filter; Menu, ContextMenu, Menubar.
- 5B: Select (single/multi-select, object values, grouping, modal, scroll arrows,
  alignItemWithTrigger).
- 5C: Combobox, Autocomplete (chips, filtering, async, activedescendant, virtualization composition).
- 5D: NavigationMenu (delay, shared viewport, nested submenus, links).

## Wave 6 — Toast / Drawer / final audit

> Implementation record (2026-12-02): Toast delivers add/close/duration/aria-live; Drawer delivers
> left/right/top/bottom modal panels on top of Dialog. update/promise, priority/limit/dedupe,
> anchored, swipe, snap points, indent, non-modal and virtual keyboard are excluded and recorded in
> the ledger.

- 6A: Toast manager (add/close/update/promise, queue, timeout, dedupe, anchored, swipe, aria-live).
- 6B: Drawer (swipe, snap points, indent, non-modal, virtual keyboard, RTL).
- 6C: Full ledger update, `kavo parity --strict` 0 planned / 0 partial; full gates, four browsers and
  docs wrap-up.

## Full matrix

| Wave | Base UI components                                                                                                                                     |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1    | Checkbox, Checkbox Group, Switch, Radio Group, Toggle, Toggle Group, Fieldset, Form, Field (upgrade)                                                   |
| 2    | Collapsible, Accordion, Separator, Avatar, Progress, Meter, Toolbar, Alert Dialog, Button (upgrade), Input (upgrade), Tabs (upgrade), Dialog (upgrade) |
| 3    | Number Field, OTP Field, Slider, Scroll Area                                                                                                           |
| 4    | Popover, Tooltip, Preview Card                                                                                                                         |
| 5    | Menu, Context Menu, Menubar, Select, Combobox, Autocomplete, Navigation Menu                                                                           |
| 6    | Toast, Drawer                                                                                                                                          |

## Acceptance commands

Each component:

```bash
pnpm vitest run packages/primitives/src/<id> packages/react/src/unstyled/<id> packages/react/src/components/<id>
pnpm exec playwright test tests/browser/<id>.spec.ts
pnpm kavo validate --trace
pnpm kavo parity
```

Each wave:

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

Final:

```bash
pnpm kavo parity --strict
pnpm test:browser:ci
```

## Risks

- Self-built positioning fails under RTL/collision/scroll/zoom: write the positioner matrix tests
  first; do not move on to overlay components until they pass.
- Select/Combobox/Autocomplete complexity: split into 5A–5D and share collection/filter/typeahead.
- Drawer gestures and snap points: pointer events unit tests + mobile-webkit.
- Toast timing/StrictMode: store unit tests + fake timers + `page.clock`.
- Browser suite growth: control the canonical stories; split CI jobs when necessary.
- Ledger drift: `knowledge:build` validation + `kavo parity --strict`.
