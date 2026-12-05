# Wave 9C — Knowledge shipping with the package and composition recipe design record

- Date: 2026-12-05
- Status: Complete
- Prerequisite: Wave 9A/9B complete; 44 components beta, 2 patterns experimental;
  `kavo validate --trace` and `kavo parity --strict` all green
- Implementation plan:
  [`docs/superpowers/plans/2026-12-05-knowledge-recipes.md`](../plans/2026-12-05-knowledge-recipes.md)
- Evidence:
  [`docs/benchmarks/2026-12-04-consumer-first.md`](../../benchmarks/2026-12-04-consumer-first.md)
  §5.9–5.10

## 1. Intent and why

Wave 8's consumer benchmark put knowledge problems behind product defects: agents could complete
8/8 tasks, but in the package-only condition they could not read guides or examples and could
only infer anatomy from the `dist` types and the bundle; meanwhile, Data Table's "header selects
the current page / selection persists across pages" was read as self-contradictory. 9A/9B fixed
"it still breaks if you follow it"; 9C answers the remaining half:

1. **Knowledge after installation must be complete.** `kavo inspect` must provide not only
   intent/API but also composition methods and copyable example source.
2. **Composition knowledge must be executable.** Select+Field, Dialog+Form and Table selection
   are not more components but recipes with stories, browser regressions and explicit
   constraints.
3. **Scope conflicts must be stated clearly.** Cross-page selection and page-level bulk actions
   are product choices, not implementation details a pattern can gloss over.

## 2. Current-state evidence

Code and artifacts verified:

- `packages/knowledge/src/load.ts` resolves guide/examples only to repository-relative paths;
  `knowledge.json` has no body, and `files` in `packages/knowledge/package.json` contains only
  `dist`/`schema`.
- `renderEntryMarkdown` has only 8 sections, and `kavo inspect`'s guide output is only a path.
- `patterns/data-table/pattern.json`'s selection description conflicts with "never claim to
  select filtered-off rows" under T2's "only applies to the current page" contract; the example
  implementation actually persists across pages.
- Dialog's `Form` story is only layout and has no `Form`/validation; Select has no standalone
  Field recipe story; Table has only a static `Selected` story and no bulk-action recipe.
- Wave 8 report 5.11 also records that the skill index lacks `alert-dialog`.

## 3. Alternatives and trade-offs

### A. Copy `guide.mdx` / `examples/` files into the package

- Pros: the files are directly visible in the tarball.
- Why not: paths in the bundle are still repository-relative; the consumer would have to resolve
  the package root and handle the MDX wrapper itself, and `inspect --json` would not get the body.
  Copying and generating two sets of content would also drift.

### B. Embed guide/examples in `knowledge.json` (chosen)

- Pros: single source of truth; the build reads source files and strips the Storybook wrapper;
  the CLI, `--json` and a future MCP all read the same copy; independent of installation layout.
- Cost: the bundle grows by about 70KB; MDX wrapper stripping and docs validation are needed.

### C. New knowledge type `recipe`

- Pros: the most precise semantics.
- Why not: the pattern already carries "how to do the thing", and Confirmation is itself a
  composition recipe; a new type would spread changes across schema, CLI, validate and MCP, and
  the benefit does not justify the cost.

### D. Only add guide prose, no pattern

- Pros: lowest cost.
- Why not: without a story and browser evidence, agents still cannot confirm "whether following
  it is correct"; 9C's value lies in turning a recipe into a verifiable asset.

### E. Change the Data Table default to page-level selection

- Pros: closer to T2's task contract.
- Why not: the example and most bulk actions need cross-page persistence; changing the default to
  page-level would break existing stories and user expectations. Choose "cross-page by default +
  explicit page-level opt-in" and explain the scope in the guide/UI.

## 4. Decision

### 4.1 Docs enter the bundle

- `ComponentEntry` / `PatternEntry` add a required `docs`:

  ```ts
  interface KnowledgeDocs {
    guide: string; // Storybook import and <Meta /> removed
    examples: { path: string; code: string }[]; // path is relative to the manifest
  }
  ```

- `packages/knowledge/src/docs.ts` handles reading and stripping. It removes only the
  `@storybook/addon-docs/blocks` import and the single-line `<Meta ... />`; ordinary imports
  inside code blocks must be kept (`button/guide.mdx` has a real counterexample).
- A missing file returns empty content, and `kavo validate` reports `docs.guide-empty` /
  `docs.example-empty`; the build fails instead of silently publishing empty docs.
- `schemaVersion` stays `0.1.0`: `docs` is an additive field; the version and compatibility
  strategy belong to 9D.

### 4.2 `kavo inspect` outputs guide/recipe and examples

- `RENDER_SECTIONS` becomes the single section list:
  `intent, anatomy, api, behavior, states, accessibility, design, guide, examples, verification`;
  all are output by default.
- The component guide heading is `## Guide`, and the pattern heading is `## Recipe`; the body
  strips its own H1 to avoid duplicating the entry header.
- Examples output a `###` heading and a ts/tsx code block by manifest-relative path;
  `--section guide,examples` narrows the output.
- The guide line in `renderVerification` is marked embedded.

### 4.3 Data Table selection scope

- Cross-page by default: selection is a set keyed by stable id and persists across
  paging/filtering/sorting; the state output reports the total count.
- The header is page-level: it selects/clears only the visible page and reflects that page's
  checked/indeterminate state; it never silently clears other pages.
- Page-level bulk actions are an explicit opt-in: selection is cleared when paging/filtering
  changes, and the scope is explained in the UI and guide.
- Add the `data-table.selection-persist` behavior and a browser regression; the guide gains a
  "Selection scope" section.

### 4.4 Three recipes

Add three experimental patterns, reusing existing components and adding no runtime API:

| pattern           | Composition                                     | Key behavior                                                                                                                    |
| ----------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `select-field`    | Form + Field + Select + Field.Error             | label/required, empty-submit error and focus, FormData/onFormSubmit, error clearing on selection                                |
| `dialog-form`     | Dialog + Form + Field + Input + Dialog.Footer   | opening focuses the first field, invalid submit keeps the dialog open, successful submit closes it, Cancel/Escape do not submit |
| `table-selection` | Table + Checkbox + Button + AlertDialog + Badge | row names, header selects within the page, disabled without selection, confirmation for the bulk update, no change on cancel    |

Each pattern has: a guide (`Patterns/<Name>/Guide`), example source, a standalone
`Patterns/<Name>` story, and a browser spec; all `must` behaviors are traceable. The three recipe
stories enter the light/dark axe scan.

## 5. Goals and non-goals

**Goals**

- After installing the tarball, `kavo inspect` can read guides/recipes and example code.
- Data Table's selection scope is no longer contradictory and has a cross-page browser
  regression.
- The three recipes have guides, examples, stories, four-browser regressions and axe.
- Existing components, tokens, parity and manifest schema are unchanged; all gates are green.

**Non-goals**

- No npm publish, no changesets, no removing private (9D).
- No manual VoiceOver/stable (9E).
- No rerunning the agent benchmark.
- No new components, tokens, manifest schema fields or parity entries.
- Do not fix the modal layer problem in Combobox/Popover/Drawer.

## 6. Public interface / data flow changes

- `@kavo-ui/knowledge`: bundle entry adds `docs`; new exports `KnowledgeDocs`,
  `KnowledgeExample`, `RENDER_SECTIONS`, `stripStorybookGuide`; `renderEntryMarkdown` adds
  `guide`/`examples`.
- `@kavo-ui/cli`: `kavo inspect` includes guide/examples by default, and section names share one
  constant with knowledge.
- No changes to React/tokens/parity.

```text
guide.mdx + examples/*.tsx
  → load (strips the Storybook wrapper)
  → knowledge.json.docs
  → kavo inspect --section guide,examples / --json
```

## 7. Risks and limitations

- Bundle growth (knowledge.json is about 548KB → 620KB); the tarball is still acceptable, and the
  `pack` smoke test has verified it.
- MDX stripping is a line-level rule; ordinary imports in code blocks are protected by tests, but
  the rule will need extending if other MDX components are introduced later.
- `docs` is a required field; old bundles are out of scope for this wave, and 9D unifies the
  version policy.
- Cross-page selection is a documented default, not enforced at runtime; page-level actions
  require the caller to clear the selection itself.
- After a successful bulk action the button is disabled, and focus cannot return to a disabled
  control; the guide explicitly requires announcing the result through the status output and
  does not promise returning focus to the bulk button.
- New patterns stay experimental, do not request a model visual review, and are not marked
  stable.

## 8. Results

- All 44 components + 5 patterns pass `kavo validate --trace`; 313 behaviors, 243 `must`
  behaviors, 0 missing.
- `kavo inspect dialog --section guide,examples` and `kavo inspect select-field` output the body
  and code blocks both in the repository and in the installed tarball; the consumer `cli:smoke`
  covers it.
- Data Table's `data-table.selection-persist` passes in four browsers; the three recipes' browser
  specs and light/dark axe all pass.
- 636 Vitest tests across 152 files; the knowledge/CLI/docs tests cover the stripping rules and
  bundle docs.
- Four-browser Playwright: 2400 cases: 1997 passed / 403 skipped (local visual baselines), 0
  failed; 169 axe scans with zero violations.
- `pnpm pack:verify` 6 packages, 0 errors; the consumer `check:install`, `cli:smoke`, typecheck,
  test, build, SSR and `test:consumer` are all green.
