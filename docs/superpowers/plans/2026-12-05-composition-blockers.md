# Wave 9A/9B — Composition blocker fixes implementation plan

- Date: 2026-12-05
- Status: Completed
- Design record: [`docs/superpowers/specs/2026-12-05-composition-blockers-design.md`](../specs/2026-12-05-composition-blockers-design.md)
- Prerequisite: Wave 8 complete; 44 components beta, 2 patterns experimental
- Evidence: [`docs/benchmarks/2026-12-04-consumer-first.md`](../../benchmarks/2026-12-04-consumer-first.md) §5

Result: all four P0 items and the Select/Field/Form integration have landed; `select.layer`,
`field.required-indicator-hidden`, `form.no-validate` and `alert-dialog.size` each have a real
browser regression; all gates and the consumer path pass.

## Goals

Fix the four P0 composition defects measured in Wave 8 and close out the P1 that makes Select
genuinely usable inside Field/Form; do not add components, do not publish and do not mark anything
stable.

## Global constraints

- Do not add dependencies, change token values or change the knowledge schema.
- Accessibility attributes come only from primitives contracts; style hooks come from the contract
  or the styled layer.
- Update the manifest, guide, story, test and code in the same commit.
- Conventional Commits, one logical change per commit; do not push.

## Tasks

### Task 1 — Field required asterisk (P0)

**Files:** `packages/react/src/components/field/field.tsx`, `styles/field.css`,
`components/field/field.test.tsx`, `components/field/component.json`, `guide.mdx`,
`tests/browser/field.spec.ts`.

- [x] The asterisk span no longer contains text; `::before { content: '*' }` generates it.
- [x] Unit tests switch to the exact `getByLabelText('Email')` query and assert the marker has no
      text.
- [x] Browser tests assert the required story's accessible name is exact and the `::before` content
      is `*`.
- [x] Update the `field.required-indicator-hidden` description and guide.

### Task 2 — Form native validation and type exports (P0/P1)

**Files:** `packages/primitives/src/form/contract.ts` + test,
`packages/react/src/unstyled/form/form.tsx` + test, `components/form/{form,index}.tsx`,
`components/form/form.stories.tsx`, `src/index.ts`, `component.json`, `guide.mdx`,
`tests/browser/form.spec.ts`.

- [x] `getFormRootProps` emits `noValidate`.
- [x] `FormRoot` defaults `noValidate = Boolean(onFormSubmit)`; an explicit false overrides it.
- [x] Add a `NativeValidation` story + browser regression (custom error appears, `novalidate`
      present).
- [x] Export `FormValues`/`FormErrors`; add the `form.no-validate` behavior.

### Task 3 — AlertDialog Header/Footer/size (P0)

**Files:** `packages/react/src/components/alert-dialog/alert-dialog.tsx` + index + stories + test,
`styles/alert-dialog.css`, `component.json`, `guide.mdx`, `parity/base-ui.json`,
`tests/browser/alert-dialog.spec.ts`.

- [x] `Header`/`Footer` reuse the Dialog parts; `Content.size` defaults to `sm` and emits
      `data-size`.
- [x] CSS writes the three width steps with `dialog.width.*` tokens.
- [x] The story switches to Header/Footer and drops inline styles; add `Large`.
- [x] Unit tests cover size and part classes; browser tests cover the lg width.
- [x] Anatomy gains Header/Footer; add the `alert-dialog.size` behavior.

### Task 4 — Select inside a modal Dialog (P0)

**Files:** `packages/react/src/unstyled/select/select.tsx` + test,
`components/select/select.stories.tsx`, `styles/select.css`, `component.json`, `guide.mdx`,
`parity/base-ui.json`, `tests/browser/select.spec.ts`.

- [x] `SelectPopup` uses `useLayer`: escape closes it and returns focus, and an outside press closes
      only the listbox.
- [x] `Select.Positioner` z-index is raised to the modal band.
- [x] `focusAfterClose` covers select/Enter/Escape.
- [x] Add an `InDialog` story + browser regression (listbox visible and clickable, Escape closes
      only the listbox, focus returns to the trigger).
- [x] Add the `select.layer` and `select.focus-return` behaviors.

### Task 5 — Select integration with Field/Form (P1 + gap fill)

**Files:** `packages/primitives/src/select/contract.ts` + test,
`packages/core/src/layer/layer-manager.ts` + test, `packages/core/src/index.ts`,
`packages/react/src/unstyled/select/select.tsx` + test, `unstyled/field/field.tsx`,
`unstyled/field/field-value.ts`, `component.json`, `guide.mdx`.

- [x] `getSelectTriggerProps` accepts an optional field and emits id/ARIA/`data-value`.
- [x] `readControlValue` falls back to `data-value`; `focusFirstControl` falls back to the trigger.
- [x] `Select.Root` gains `name` and an internal hidden input; value changes dispatch `change`.
- [x] core gains `isNodeInLayerAbove`; Field focusout ignores focus in overlays.
- [x] Add the `select.field` and `select.form-value` behaviors and tests (label,
      required/invalid/describedby, validate reads the value, FormData, error clearing, onBlur not
      triggered by an open listbox).

### Task 6 — Docs and evidence close-out

- [x] The Dialog guide gains the close sequence.
- [x] Recapture alert-dialog light/dark and update `visualReview`.
- [x] `docs/roadmap.md` marks 9A/9B complete and adds the Wave 9 history and links.

## Acceptance

1. All four P0 items have browser regressions; for Select inside a Dialog, a click at the listbox
   center hits the listbox.
2. The exact label query for Field required passes; the asterisk does not affect the accessible
   name.
3. Form shows custom errors when `onFormSubmit` is present; native validation remains without a
   handler.
4. AlertDialog's Header/Footer/size work; widths match the tokens.
5. Select + Field + Form covers label, ARIA, validate, FormData and error clearing.
6. All gates green: `typecheck`, `check`, `test`, `test:browser`, `test:a11y`,
   `kavo validate --trace`, `kavo parity`, `pack:verify` and the consumer path.

## Not doing

- 9C (guides/recipes shipping with knowledge, Data Table semantics), 9D (release v0.2), 9E
  (stable).
- The same layer problem for Combobox/Popover inside a modal (recorded for the next round).
- Rerunning the agent benchmark.
