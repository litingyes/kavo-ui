# Wave 8 — Consumer First benchmark report

- Date: 2026-12-04
- Status: Complete (8 runs + 8 blind reviews)
- Design record: [`docs/superpowers/specs/2026-12-04-consumer-first-design.md`](../superpowers/specs/2026-12-04-consumer-first-design.md)
- Plan: [`docs/superpowers/plans/2026-12-04-consumer-first.md`](../superpowers/plans/2026-12-04-consumer-first.md)
- Raw results: `docs/benchmarks/results/*.json`

## 1. Conclusions

1. **Packaging and the consumer path hold.** The 6 packages can be packed, verified and installed
   from a tarball; `examples/console` typechecks, builds and server-renders under both React 19 and
   18.3;
   the consumer CLI's `list / inspect / search / parity` work, and `validate` makes the
   "repository-only" boundary explicit.
2. **All 8 tasks were completed.** All 8 runs across 4 tasks × 2 conditions (knowledge / package)
   passed the hidden acceptance test, typecheck and the production build; no task appeared that
   only the knowledge condition could complete.
3. **The difference is in quality, not completion rate.** Blind review totals: knowledge 4.25 /
   package 3.75; compositionFit 4.5 / 3.25; clarity 4.5 / 3.75. In 3 of 4 tasks, the knowledge
   condition completed the task with fewer added lines (648 vs 672, including tests).
4. **The real blockers are product-level composition defects, not missing knowledge.** Select is
   unusable inside a modal Dialog, `Field.Root required` pollutes the label, `Form` does not
   disable native validation, AlertDialog lacks layout parts, Select does not connect to Field,
   and the knowledge package does not ship guides/examples. These defects were encountered
   repeatedly in both conditions.
5. **Next-step priority: fix consumer P0 friction first, then publish v0.2; stable is a parallel
   manual track; new patterns and MCP come after.**

## 2. Method

- Starting point: `examples/console` (Members + Settings), installed only from the tarballs in
  `.artifacts/pack`.
- Conditions:
  - `knowledge`: `KAVO_SKILL.md` + the installed CLI (`pnpm exec kavo`) + the example README.
  - `package`: the example README + the TypeScript types in the installed packages; no skill, no
    CLI, no component guides.
- Tasks: T1 role filter, T2 bulk deactivate, T3 profile validation, T4 invite member. The task
  text and acceptance contract are identical.
- Each run: a separate directory, a single-turn subagent, no follow-up prompts; afterward the
  hidden acceptance test + typecheck + build are evaluated automatically, and a diff is generated.
  A separate blind-review agent sees only the diff, the acceptance result and the task contract,
  and does not know the condition.
- Dimensions: componentReuse, compositionFit, consistency, accessibility, clarity, each 1–5.

## 3. Results

| run          | acceptance | typecheck | build | added lines | blind review total | reuse | composition | consistency | a11y | clarity |
| ------------ | ---------- | --------- | ----- | ----------- | ------------------ | ----- | ----------- | ----------- | ---- | ------- |
| t1-knowledge | ✅         | ✅        | ✅    | 99          | 5                  | 5     | 5           | 5           | 4    | 5       |
| t1-package   | ✅         | ✅        | ✅    | 122         | 4                  | 5     | 5           | 5           | 5    | 4       |
| t2-knowledge | ✅         | ✅        | ✅    | 244         | 4                  | 5     | 5           | 5           | 4    | 4       |
| t2-package   | ✅         | ✅        | ✅    | 256         | 4                  | 5     | 3           | 4           | 4    | 4       |
| t3-knowledge | ✅         | ✅        | ✅    | 42          | 5                  | 5     | 5           | 5           | 4    | 5       |
| t3-package   | ✅         | ✅        | ✅    | 79          | 3                  | 5     | 2           | 4           | 3    | 3       |
| t4-knowledge | ✅         | ✅        | ✅    | 263         | 3                  | 5     | 3           | 4           | 3    | 4       |
| t4-package   | ✅         | ✅        | ✅    | 215         | 4                  | 4     | 3           | 3           | 4    | 4       |

Averages:

| Condition | acceptance | added lines | total | composition | clarity |
| --------- | ---------- | ----------- | ----- | ----------- | ------- |
| knowledge | 4/4        | 162         | 4.25  | 4.5         | 4.5     |
| package   | 4/4        | 168         | 3.75  | 3.25        | 3.75    |

Signals: across the 8 run diffs, `handRolledControls = 0`, `rawColors = 0`, `inlineStyles = 0`,
`rawPx = 0`. `kavoImports` is 2 only in t4-knowledge and 0 elsewhere — most changes add symbols
to an existing import block, so the metric has little discriminating power and the report draws
no conclusion from it.

## 4. Task interpretations

- **T1 (role filter)**: knowledge 5 / package 4. Both used Select; the knowledge version put
  Select inside Field and composed Empty, scoring higher; the package version used `placeholder`
  to stand in for the current value, and its label and aria-label duplicated each other.
- **T2 (bulk deactivate)**: 4 / 4. The knowledge version hewed closer to the Data Table pattern
  (CheckboxGroup approach, Table.Row selected, complete AlertDialog anatomy); the package version
  hand-rolled select-all logic and had no Table.Row selected, so its total was pulled down by
  composition (3).
- **T3 (profile validation)**: 5 / 3. The knowledge version used
  `Field.Root validate + Field.Error`; the package version bypassed Field, hand-rolled FormData
  validation and then fed it into Form's server-error channel, and focus did not land on the
  first invalid control. This is the knowledge condition's clearest win.
- **T4 (invite member)**: 3 / 4. The knowledge version's composition was closer to the system
  (Dialog.Trigger, Field validation, Select), but to work around the Select-in-Dialog product
  defect it portaled the listbox into `Dialog.Content`; in a real browser the listbox was clipped
  by transform/overflow (see §5.1), and the blind review deducted points for that. The package
  version used `closeOnOutsidePress={false}` and passed acceptance, but keyboard and layer
  behavior still carry risks.

## 5. Product friction list

Ordered by whether it blocks real consumption. Each item is reproducible in at least one run.

### P0 — Blocks real use

**5.1 Select is unusable inside a modal Dialog.**

- Default behavior: Select does not register a layer; clicking an option is treated by Dialog as
  an outside press and the popup closes; Dialog's focus guard pulls focus away from the listbox;
  Escape closes the whole Dialog instead of the listbox.
- The community workaround `Select.Portal container={Dialog.Content}` does not work either:
  `Dialog.Content` has a transform and `overflow: auto`, so the fixed-position listbox is offset
  relative to it and clipped. I re-verified with Playwright: the listbox top is 721px (content
  top 207, height 386), and `elementFromPoint` at its center returns
  `DIV.kavo-dialog-backdrop`.
- Evidence: t4-knowledge, t4-package.

**5.2 `Field.Root required` writes `*` into the label text.**

- The required asterisk appended inside `Field.Label` is `aria-hidden`, but Testing Library's
  label text becomes `Name*`, so an exact `getByLabelText('Name')` fails; most agents therefore
  avoid `required`.
- Evidence: t3-knowledge, t3-package, t4-knowledge, t4-package.

**5.3 `Form` does not turn off native constraint validation.**

- `type="email"` or `required` makes the browser intercept before the submit event, so Kavo's
  `validate` and `Field.Error` never appear; agents must add `noValidate` themselves. Both
  conditions hit this.
- Evidence: t3-knowledge, t3-package, t4-knowledge, t4-package.

**5.4 AlertDialog lacks `Header` / `Footer` / `size`.**

- It has only `Root/Portal/Backdrop/Content/Title/Description/Close`; agents can only mix
  `Dialog.Header/Footer` into `AlertDialog.Content`, and `size` is rejected by the types. The
  style hook `.kavo-alert-dialog-content .kavo-dialog-footer` shows that this is the "expected
  usage", but it is not documented.
- Evidence: t2-knowledge, t2-package.

### P1 — Markedly increases confusion and code volume

**5.5 `Select.Trigger` does not connect to the Field context.**

- `Switch.Root` picks up `field.ids.controlId`; Select does not. Wrapping Select in
  `Field.Root + Field.Label` leaves a `<label>` pointing at a nonexistent id, and the combobox
  has no accessible name. Agents can only hand-write `controlId`/`id` or `aria-label`.
- Evidence: t1-knowledge, t1-package.

**5.6 Select does not return focus to the trigger after closing.**

- The internal focus scope activates before the Popup unmounts, so it cannot save the target;
  agents hand-write focus in `onValueChange`.
- Evidence: t4-knowledge.

**5.7 Dialog closing is asynchronous (presence/animation frames).**

- After closing, `role="dialog"` remains in the DOM for another frame; acceptance tests and
  existing tests need `waitFor`. This is not documented.
- Evidence: t2-knowledge, t4-knowledge, and the first failure of the benchmark acceptance test.

**5.8 `FormValues` / `FormErrors` are not public types.**

- `@kavo-ui/react` does not export them; agents infer them from `FormRootProps['onFormSubmit']`.
- Evidence: t4-knowledge.

### P2 — Knowledge/documentation layer

**5.9 Guides and examples do not ship with the knowledge package.**

- `kavo inspect` has intent/API/behavior, but no guide or composition examples; `guide.mdx` is
  not in the tarball. Agents read the `dist` types and the bundle to infer anatomy (the T1
  package run explicitly recorded this).
- Evidence: t1-knowledge, t1-package, t4-package.

**5.10 Knowledge entries contradict each other.**

- The Data Table pattern says "selection survives paging and filtering", while this wave's T2
  contract requires "select only the current page"; the knowledge agent explicitly called out
  the conflict and ultimately followed the task contract. The pattern needs to state its scope
  conditions and overridable items clearly.
- Evidence: t2-knowledge.

**5.11 The skill's component index is incomplete.**

- `alert-dialog` is not in the SKILL.md index table, but `kavo list` has it; agents can only
  discover it through the CLI.
- Evidence: t2-knowledge.

**5.12 English pluralization in the Toast copy template.**

- The contract's `<count> members deactivated` makes a single selection read "1 members". This
  is a benchmark copy issue, not a product defect; the next round of acceptance should use
  `members`/`member` or neutral copy.

## 6. Wave 9 candidate ranking

| Candidate                                                                                                 | Evidence strength                                                                            | Impact                                                                         | Cost                                      | Rank             |
| --------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ----------------------------------------- | ---------------- |
| Fix P0/P1 composition defects + ship guides/examples with the knowledge package                           | High (hit repeatedly across 4 tasks, with real-browser re-verification)                      | High: decides whether Select/Dialog/Form can actually be used in business code | Medium                                    | **1**            |
| Publish v0.2 (npm org, changesets, remove private, publishConfig, per-package README, post-release smoke) | Medium-high: packaging/installation are proven, release steps are not done                   | High: the last gate for external usability                                     | Medium, needs manual work                 | **2**            |
| Stable core components (manual VoiceOver/Safari evidence)                                                 | Medium: automation is complete, manual evidence is 0                                         | Medium-high: credibility narrative                                             | Manual time; can run in parallel with 1/2 | **3 (parallel)** |
| Page patterns / recipes (Settings, CRUD, Onboarding, Command palette, DatePicker)                         | Medium: agents can compose, but recipes are missing; the Data Table pattern needs correction | Medium: expands page capability                                                | High                                      | 4                |
| MCP, `kavo init`, project-level validate, registry                                                        | Low: the CLI works on the consumer side, but project-level validate is still undefined       | Medium: Agent interface differentiation                                        | High                                      | 5                |

Rationale:

- **Fix product defects before publishing**: after release these defects would be exposed at the
  cost of real users; Select-in-Dialog and Form native validation in P0 are at the "breaks as
  soon as you use it" level. Fix them before v0.2; the release itself is then a consumer
  regression test.
- **Stable in parallel**: manual VoiceOver does not depend on code waves, but it needs you
  personally; pick 8–10 core components first, to avoid reworking the API after doing all 44.
- **Patterns later**: this wave proves agents can compose existing components; what is missing
  is recipes such as Select+Field, Dialog+Form and Table selection, not more components. First
  codify the recipes into knowledge, then decide whether Settings/CRUD justify new components.
- **MCP last**: the CLI's `list/inspect/search/parity` have been used by agents in practice; MCP
  would expose the same set of operations. MCP only becomes meaningful once project-level
  validate and the release path are settled.

## 7. Judgment on the thesis

- **"Agents can compose reliably"**: holds on the 4 controlled tasks; 8/8 pass acceptance, 0
  hand-rolled native controls, 0 raw colors.
- **"Knowledge makes the output better"**: holds directionally (4.25 vs 3.75, composition 4.5
  vs 3.25), but N=4, and the T4 counterexample shows that product defects can cancel the
  knowledge advantage; this cannot be claimed as statistically significant.
- **"Consumable"**: packaging, installation, SSR, CLI, and browser a11y/320px are all proven;
  npm publishing is still not done.
- **"stable"**: not advanced this wave; manual evidence is still 0.

## 8. Limitations

- The run directory is inside the repository (`.artifacts/bench`), so a package-only agent could
  in theory read the repository docs; the brief forbids it and the review looks at the diff, but
  this is not a hard sandbox. Use the results directionally.
- Added lines include tests; the knowledge condition was more willing to write tests, so line
  counts are not a direct measure of implementation size.
- Blind review is model judgment, not user research; a four-task sample is not statistically
  significant.
- The T4-knowledge listbox clipping was re-verified afterward with Playwright and is not part of
  the benchmark's automated acceptance; the next round should include "the listbox is visible
  and clickable in a real browser" in acceptance.

## 9. Reproduction

```bash
pnpm build
pnpm pack:verify
pnpm --dir examples/console run setup
pnpm --dir examples/console run typecheck
pnpm --dir examples/console run test
pnpm --dir examples/console run build
pnpm --dir examples/console run ssr
pnpm --dir examples/console run cli:smoke
pnpm test:consumer

# single benchmark run
pnpm exec tsx scripts/bench-prepare.ts --task t1 --condition knowledge --id t1-knowledge
pnpm exec tsx scripts/bench-evaluate.ts --id t1-knowledge --task t1
```

Results and raw diffs are in `docs/benchmarks/results/` and `.artifacts/bench/` (the latter is
not committed).
