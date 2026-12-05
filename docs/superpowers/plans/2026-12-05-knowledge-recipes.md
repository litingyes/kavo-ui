# Wave 9C — Knowledge shipping with the package and composition recipe implementation plan

- Date: 2026-12-05
- Status: Completed
- Design record: [`docs/superpowers/specs/2026-12-05-knowledge-recipes-design.md`](../specs/2026-12-05-knowledge-recipes-design.md)
- Prerequisite: Wave 9A/9B complete; 44 components beta, 2 patterns experimental
- Evidence: [`docs/benchmarks/2026-12-04-consumer-first.md`](../../benchmarks/2026-12-04-consumer-first.md) §5.9–5.10

Result: guides and example source now ship in `knowledge.json`, and `kavo inspect` outputs
`## Guide` / `## Recipe` and code blocks by default; Data Table states its cross-page/page-level
selection scope explicitly and has a four-browser regression; the `select-field`, `dialog-form` and
`table-selection` recipes each have a guide, example, story, browser spec and light/dark axe.

Final gates: 636 Vitest / 152 files; Playwright 2400 (1997 passed / 403 skipped, 0 failed); axe 169
with zero violations; `pack:verify` 6 packages and 0 errors; consumer typecheck/test/build/SSR,
`cli:smoke` and `test:consumer` all green.

## Goals

Make the installed `@kavo-ui/knowledge` carry readable guides and examples, and turn the
Select+Field, Dialog+Form and Table selection composition approaches into verifiable patterns; do
not add components, change the React public API, publish or mark anything stable.

## Global constraints

- Do not add dependencies, change token values, change the manifest Zod schema or change the parity
  ledger.
- Accessibility attributes come only from primitives contracts; style hooks come from the contract
  or the styled layer.
- Update the manifest, guide, story, test and code in the same commit.
- The Storybook wrapper in `guide.mdx` is stripped only in the bundle; the source file keeps serving
  Storybook.
- New patterns stay experimental; do not request a visual review.
- Conventional Commits, one logical change per commit; do not push.

## Tasks

### Task 1 — docs enter the knowledge bundle

**Files:** `packages/knowledge/src/types.ts`, `docs.ts` (new), `load.ts`, `validate.ts`,
`index.ts`, `test/docs.test.ts` (new).

- [x] `KnowledgeDocs` / `KnowledgeExample` types; the entry gains a required `docs`.
- [x] `readKnowledgeDocs` reads guides and examples; `stripStorybookGuide` removes only the
      Storybook import and `<Meta />` while keeping ordinary imports inside code blocks.
- [x] Both the component and pattern loaders fill in docs, and example paths use manifest-relative
      paths.
- [x] Validation gains `docs.guide-empty`, `docs.examples-mismatch` and `docs.example-empty`.
- [x] Tests cover all docs, the code-block import in the button guide, example paths/content and
      the stripping boundaries.

### Task 2 — `kavo inspect` outputs guide/recipe and examples

**Files:** `packages/knowledge/src/render.ts`, `packages/cli/src/commands/inspect.ts`,
`packages/cli/test/cli.test.ts`, `packages/knowledge/test/knowledge.test.ts`.

- [x] Export `RENDER_SECTIONS`; add `guide` and `examples` sections and output them by default.
- [x] Components use `## Guide` and patterns use `## Recipe`; the guide's own H1 is stripped.
- [x] Examples output the manifest-relative path and a ts/tsx code block; `renderVerification`
      marks them embedded.
- [x] The CLI reuses `RENDER_SECTIONS` and `--section guide,examples` works.
- [x] Unit tests cover rendering and the pattern list (5).

### Task 3 — Data Table selection semantics

**Files:** `packages/knowledge/patterns/data-table/pattern.json`, `guide.mdx`,
`tests/browser/data-table.spec.ts`.

- [x] The behavior description changes to "header selects the current page + status reports the
      total".
- [x] Add `data-table.selection-persist`: keyed by stable id and preserved across
      pagination/filtering.
- [x] The guide gains "Selection scope": cross-page by default, page-level as an explicit opt-in.
- [x] Browser regression: check rows on page 1 → select all on page 2 → filter → return to page 1
      and the selection is still there; clearing from the header affects only the current page.

### Task 4 — `select-field` recipe

**Files:** `packages/knowledge/patterns/select-field/*`,
`packages/react/src/components/select/select-field.stories.tsx`,
`tests/browser/select-field.spec.ts`.

- [x] Pattern manifest (4 must behaviors), guide and example.
- [x] Story `Patterns/SelectField`; Form + Field(required, onChange validate) + Select.
- [x] Browser coverage for label/required, the empty-submit error and focus, error clearing on
      value selection, and onFormSubmit receiving the value.

### Task 5 — `dialog-form` recipe

**Files:** `packages/knowledge/patterns/dialog-form/*`,
`packages/react/src/components/dialog/dialog-form.stories.tsx`,
`tests/browser/dialog-form.spec.ts`.

- [x] Pattern manifest (4 must behaviors), guide and example (controlled open + initialFocusRef +
      Form).
- [x] Story `Patterns/DialogForm` and `DialogFormOpen`.
- [x] Browser coverage for focusing the first field on open, keeping the dialog open and focusing
      the error on invalid submit, closing and reporting success on valid submit, and Cancel not
      submitting.

### Task 6 — `table-selection` recipe

**Files:** `packages/knowledge/patterns/table-selection/*`,
`packages/react/src/components/table/table-selection.stories.tsx`,
`tests/browser/table-selection.spec.ts`.

- [x] Pattern manifest (5 must behaviors), guide and example (Table + Checkbox + AlertDialog +
      Badge).
- [x] Story `Patterns/TableSelection`.
- [x] Browser coverage for row names, header selection limited to the page, disabled with no
      selection, confirming a bulk update and clearing it, and Cancel leaving state unchanged.
- [x] Explicitly state that the button is disabled after a successful bulk action, with no promise
      that focus returns to a disabled control.

### Task 7 — Evidence and docs close-out

**Files:** `tests/browser/a11y.spec.ts`, `examples/console/scripts/cli-smoke.ts`,
`skills/kavo-ui/SKILL.md`, `README.md`, `PRODUCT.md`, `apps/storybook/stories/*.mdx`,
`docs/quality/*`, `docs/architecture/knowledge-schema.md`, `docs/roadmap.md`,
`examples/console/README.md`, design/implementation records.

- [x] The three recipe stories enter light/dark axe.
- [x] The consumer `cli:smoke` asserts the installed guide, example and recipe are readable.
- [x] The skill gains `alert-dialog` and the three recipes, and the workflow adds `--section guide`.
- [x] README/PRODUCT/Storybook/quality docs update the pattern count and trace counts.
- [x] The roadmap marks 9C complete; the architecture doc records the docs data flow.
- [x] Add this design and implementation record.

## Acceptance

1. `kavo inspect dialog --section guide,examples` and `kavo inspect select-field` output the body,
   recipe and code blocks; the same holds for the installed tarball (consumer smoke).
2. Data Table's cross-page persistence and page-scoped header clearing pass in four browsers; the
   guide spells out both selection scopes.
3. The three recipes' stories and browser specs exist; every `must` behavior traces.
4. `kavo validate --trace` 0 missing; `kavo parity --strict` still 0 planned/partial.
5. All gates green: `typecheck`, `check`, `test`, `test:browser`, axe, `pack:verify` and the consumer
   path.

## Not doing

- 9D (npm org, changesets, dropping private, per-package README).
- 9E (manual VoiceOver/Safari evidence for stable).
- Rerunning the agent benchmark; fixing the modal layer for Combobox/Popover/Drawer.
- Adding components, tokens, manifest schema fields or parity entries.
