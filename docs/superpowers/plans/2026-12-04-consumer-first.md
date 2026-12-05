# Wave 8 — Consumer First implementation plan

- Date: 2026-12-04
- Status: Completed
- Design record: [`docs/superpowers/specs/2026-12-04-consumer-first-design.md`](../specs/2026-12-04-consumer-first-design.md)
- Prerequisite: Wave 0–7 complete; 44 components beta, 2 patterns experimental

Result: 6 packages can be packed, installed and rendered with SSR (React 19 + 18.3); the consumer
CLI works; 8/8 benchmark runs passed acceptance; the report is at
[`docs/benchmarks/2026-12-04-consumer-first.md`](../../benchmarks/2026-12-04-consumer-first.md).

## Goals

Run an independent consumer app against the real packed artifacts (tarballs), and have a sub-agent
actually attempt 4 fixed UI tasks under two conditions ("with knowledge / package only") to
produce a ranking basis for the next wave's priorities; do not add components, do not publish to npm
and do not mark anything stable.

## Why this step (discovery findings)

Verified: both `pnpm kavo validate --trace` and `pnpm kavo parity --strict` are green; 44 components
beta, 2 patterns experimental; 613 Vitest, 2304 Playwright, 163 axe. The repository had no
`examples/`, every package was `private: true`, and there was no evidence for SSR, React 18 or
installing packed artifacts.

Consumer defects reproduced in practice:

- `@kavo-ui/knowledge`'s `exports["."]` pointed at `./src/index.ts` while `files` contained only
  `dist`/`schema`; installing the packed CLI failed with
  `ERR_MODULE_NOT_FOUND .../knowledge/src/index.ts`.
- `exports["./parity.json"]` pointed at `./parity/base-ui.json`, which was not in the tarball;
  `kavo parity` failed on the consumer side.
- The manifest after `pnpm pack` kept `private: true` (this round does not publish; logged as a v0.2
  blocker).
- The reverse check held: packed `@kavo-ui/react` + `tokens` installed and rendered with SSR in a
  standalone project, with both React 19 and 18.3 passing; pnpm 12 can resolve a `file:` tarball as a
  transitive dependency through `overrides` in `pnpm-workspace.yaml`.

Priority conclusions:

| Direction                  | This round          | Rationale                                                                                                                   |
| -------------------------- | ------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Consumer + agent benchmark | Do                  | The only link with no evidence that nonetheless underpins the whole product narrative; it will reorder the other directions |
| Release readiness v0.2     | Partially folded in | Packaging/install verification folds into this wave; public release waits for consumer evidence                             |
| Stable core components     | Deferred            | Manual VoiceOver is costly; evidence would be redone after composition problems surface on the consumer side                |
| Breadth of page patterns   | Deferred            | We still do not know what agents lack in real tasks; measure first, then fill gaps                                          |
| MCP / Registry             | Deferred            | Depends on release and the consumer path; first get evidence that the CLI works on the consumer side                        |

## Global constraints

- Node 26, pnpm 12.23.0, TS 6.0.3 (pinned).
- Do not add components; do not change `@kavo-ui/react`'s public props / parts / `data-kavo-*`
  contracts; do not change token values.
- Keep every package `private: true`; do not run `npm publish`, do not create an npm org and do not
  add changesets.
- `examples/console` is not added to the root `pnpm-workspace.yaml`; it has its own
  `pnpm-workspace.yaml` and lockfile and installs only from `.artifacts/pack/*.tgz`.
- Do not commit `.artifacts/`, `examples/console/node_modules` or example build output.
- Keep the existing gates green: `pnpm typecheck`, `pnpm check`, `pnpm test`, `pnpm build`,
  `pnpm kavo validate --trace`, `pnpm kavo parity --strict`.
- Conventional Commits, one logical change per commit; do not push.

## Public API / data flow changes

- `@kavo-ui/knowledge`: the root entry no longer exports the build-time `extractApi` (to keep
  `react-docgen-typescript` out of runtime); adds `dist/index.js` + `dist/index.d.ts`;
  `exports["."]` points at dist; `exports["./parity.json"]` points at `./dist/parity.json`. The
  schema and `knowledge.json` exports are unchanged.
- `@kavo-ui/cli`: `loadKnowledge()` gains `isKavoRepository`; `kavo validate` gives a clear error
  outside a Kavo checkout; `list/search/inspect/parity` work on the consumer side.
- New root scripts `pack:verify` and `test:consumer`; new example project and benchmark directory.
- No React component API / knowledge schema / token changes.

## Review Focus (the five most likely to be broken by real input)

1. **Installing only some tarballs** (missing knowledge/core/primitives): the error must point
   straight at the missing package; `check-install.mjs` verifies right after install (Task 2).
2. **Forgetting to import CSS**: the component structure works but is unstyled; consumer Playwright
   catches it by asserting computed styles (button background, table border, focus ring) (Task 3).
3. **Lockfile portability**: changes to `.artifacts` paths or versions break installs on a fresh
   clone; CI reruns setup from a clean checkout and uses `--frozen-lockfile` as the check (Task 7).
4. **Benchmark contamination**: the agent in the package-only condition reads the repo's skill/docs;
   isolate the run directory + constrain the brief + state the limitation in the report (Task 5/6).
5. **The agent edits package.json / installs new dependencies**: the evaluation script rejects it by
   hash and records that run as a failure (Task 5).

## Goals and non-goals

**Goals**

- Packed artifacts install in a clean project; the CLI works on the consumer side; the knowledge
  package has a real runtime entry.
- The two-page standalone app builds from tarballs, renders with SSR and passes browser
  verification.
- 4 tasks × 2 conditions = 8 agent runs, producing reviewable results and a friction list.
- Use this evidence to rank the Wave 9 candidates and update the roadmap.

**Non-goals**

- Do not publish to npm, build MCP/registry, add components, mark anything stable, build a docs
  site, support Vue or redo the visuals.

## Acceptance (definition of done)

1. `pnpm pack:verify` exits 0; the report shows 0
   `missing-export-target|missing-bin-target|workspace-protocol` across the 6 packages;
   `private: true` is logged as a warning only. The knowledge tarball contains `dist/index.js`,
   `dist/index.d.ts`, `dist/knowledge.json`, `dist/parity.json` and `schema/*.json`.
2. In a temporary directory with only packed tarballs installed: `kavo list`,
   `kavo inspect dialog --section intent`, `kavo search confirmation` and `kavo parity --missing`
   all exit 0; `kavo validate` prints a clear "applies to the Kavo repository only" message and
   exits 1.
3. `examples/console` installs from tarballs; `typecheck`, `test`, `build` and `ssr` pass; the
   React 18.3 matrix passes as well; `check-install` proves `@kavo-ui/*` resolves to tarballs rather
   than `packages/*`.
4. Consumer Playwright: 0 axe violations for both pages in light/dark; no horizontal overflow at
   320px; button/table/focus-ring computed styles match expectations.
5. The 4 acceptance tests all fail on the baseline (as expected); all 8 runs have recorded
   results; the report includes pass rate, reuse/style signals, blind review scores, ≥3 friction
   items and the Wave 9 ranking.
6. All gates rerun green; README/AGENTS/roadmap/gates/skill match the implementation.

## Tasks

### Task 0 — Record the design and plan (in progress)

**Files:** Create `docs/superpowers/specs/2026-12-04-consumer-first-design.md`,
`docs/superpowers/plans/2026-12-04-consumer-first.md`; Modify `docs/roadmap.md`.

- [x] Write the spec and this plan.
- [x] `pnpm check` passes; commit `docs(next): record consumer-first design and plan`.

### Task 1 — Packaging contract gate + installable knowledge

**Files:** Create `scripts/verify-packages.ts`, `packages/knowledge/tsup.config.ts`; Modify
`package.json`, `tsconfig.json` (include `scripts/**/*.ts`), `.gitignore` (`.artifacts/`),
`packages/knowledge/package.json`, `packages/knowledge/src/index.ts`,
`docs/architecture/overview.md`.

**Interfaces:**

- `pnpm pack:verify` → packs `tokens/core/primitives/react/knowledge/cli` into `.artifacts/pack/`,
  writes `manifest.json` and `report.json`; exits 1 on any `missing-export-target`,
  `missing-bin-target`, `workspace-protocol` or `missing-files`.
- Checks: every string target of exports/bin exists inside the tarball; the `types` target exists;
  the bin starts with `#!/usr/bin/env node`; the packed manifest has no `workspace:`; a
  `private: true` entry is logged as a warning.
- knowledge: `tsx scripts/build.ts && tsup`; tsup entry `src/index.ts`, ESM, dts,
  `external: ['zod']`, `clean: false`, `tsconfig: '../../tsconfig.build.json'`; the root entry
  drops the `extractApi` export.

- [x] Write the verifier; run it first and confirm knowledge reports `missing-export-target`.
- [x] Change knowledge; `pnpm knowledge:build`.
- [x] Rerun `pnpm pack:verify` → green.
- [x] Temporary-directory smoke: install the `cli` + `knowledge` tarballs and run `kavo list` and
      `kavo parity`.
- [x] `pnpm test`, `pnpm kavo validate --trace` and `pnpm kavo parity --strict` pass; commit
      `feat(packaging): verify tarball contracts and make knowledge installable`.

### Task 2 — Standalone consumer app skeleton (install / build / SSR / React 18)

**Files:** Create `examples/console/{package.json,pnpm-workspace.yaml,tsconfig.json,vite.config.ts,index.html,vitest.config.ts,README.md}`,
`examples/console/scripts/{setup.mjs,check-install.mjs,ssr.mjs}`,
`examples/console/src/{main.tsx,App.tsx,entry-server.tsx,app.css}`,
`examples/console/src/test/setup.ts`.

**Interfaces:**

- Depends on `@kavo-ui/react@0.1.0`, `@kavo-ui/tokens@0.1.0`; devDeps include
  `@kavo-ui/cli@0.1.0`, React 19, Vite, TS, Vitest and Testing Library.
- `pnpm-workspace.yaml`: `packages: []` + `overrides` pointing all 6 `@kavo-ui/*` packages at
  `file:../../.artifacts/pack/<tarball>`.
- `scripts/setup.mjs`: run `pnpm --dir ../.. run pack:verify` first, read `manifest.json` to
  generate overrides, then `pnpm install --ignore-scripts`; supports `--no-pack`.
- `scripts/check-install.mjs`: assert every `@kavo-ui/*` resolves to a path containing
  `.artifacts/pack` or `.pnpm/...file+` and not `../../packages/`; `kavo list` exits 0.
- `entry-server.tsx` exports `render(): string`; `ssr.mjs` asserts the output contains key markers.
- `README.md` is the only consumer documentation for the package-only condition.

- [x] Write the skeleton; `pnpm pack:verify && pnpm --dir examples/console run setup`.
- [x] `check-install`, `typecheck`, `build`, `ssr` and `test` pass.
- [x] React 18 smoke passes (temporarily install 18.3 + matching `@types`, then restore the
      lockfile).
- [x] Commit `feat(examples): add standalone consumer console from packed packages`.

### Task 3 — Two pages and consumer-level browser verification

**Files:** Create `examples/console/src/data.ts`, `src/screens/MembersScreen.tsx`,
`src/screens/SettingsScreen.tsx`, `src/components/*`, `src/**/*.test.tsx`; Create
`playwright.consumer.config.ts`, `tests/consumer/console.spec.ts`; Modify the root `package.json`
(`test:consumer`), `tsconfig.json` (include `tests/consumer`).

- [x] Write the failing tests first: search filtering, role filtering, pagination, delete
      confirmation + Toast, settings form save, theme switching.
- [x] Implement the pages; tests, `typecheck` and `build` pass.
- [x] Consumer Playwright: 0 axe violations for Members/Settings in light/dark; button backgrounds
      and table borders are non-transparent; focus rings are visible; no overflow at 320px;
      `pnpm test:consumer` passes.
- [x] Commit `feat(examples): compose members and settings screens with tests`.

> Note: do not implement role filtering, bulk deactivate, the invite dialog or settings form
> validation — they are the 4 benchmark tasks in Task 5.

### Task 4 — CLI consumer-mode smoke + skill copy fixes

**Files:** Modify `packages/cli/src/knowledge.ts`, `packages/cli/src/commands/validate.ts`,
`skills/kavo-ui/SKILL.md`; Create `packages/cli/test/consumer-mode.test.ts`,
`examples/console/scripts/cli-smoke.mjs`; Modify `examples/console/README.md`.

**Interfaces:**

- `loadKnowledge(): LoadedKnowledge` gains `isKavoRepository: boolean`; export the pure function
  `isKavoRepository(root: string)` for tests.
- `validate` prints "`kavo validate` validates the Kavo repository, not a consuming project." when
  `isKavoRepository === false` and exits 1.
- Skill: consumer commands change to `pnpm exec kavo ...`; `validate --trace` is marked as a
  repository maintainer command.

- [x] Write the failing `consumer-mode` test.
- [x] Implement the guard and the skill changes; `cli-smoke` passes.
- [x] `pnpm test` and `pnpm kavo validate --trace` pass; commit
      `feat(cli): guard repository-only validation and align consumer skill`.

### Task 5 — Benchmark harness (tasks, acceptance tests, run/evaluate scripts)

**Files:** Create `docs/benchmarks/tasks/{t1-role-filter,t2-bulk-deactivate,t3-profile-form,t4-invite-member}.md`,
`docs/benchmarks/acceptance/{t1..t4}.test.tsx`, `scripts/bench-prepare.ts`,
`scripts/bench-evaluate.ts`, `examples/console/vitest.bench.config.ts`; Modify `tsconfig.json`.

**Interfaces:**

- `node scripts/bench-prepare.ts --task t1 --condition knowledge --id t1-knowledge`: copies the
  example source to `.artifacts/bench/<id>/`, writes overrides with absolute paths, writes
  `BRIEF.md`, and runs `pnpm install --ignore-scripts`.
- `node scripts/bench-evaluate.ts --id <id> --task <t1..t4>`: hash check; copy the acceptance tests;
  run `vitest run --config vitest.bench.config.ts`; run typecheck/build; write the result JSON and
  `diff.patch`.
- Metrics fields: `runId, task, condition, typecheck, build, acceptance, packageJsonUnchanged,
  lockfileUnchanged, kavoImports, handRolledControls, rawColors, inlineStyles, rawPx,
  reviewerScore, notes`.
- Task contracts:
  - **T1** Members gains a Select with the accessible name "Role" (All/Admin/Editor/Viewer);
    filtering returns to page 1; with no results, Empty + "Clear filters".
  - **T2** A "Select all members on this page" Checkbox in the header; after selecting,
    "Deactivate selected" opens an alertdialog; on confirm, the status Badge becomes "Inactive", a
    Toast announces the count, the selection clears and focus returns to the trigger button.
  - **T3** The Settings Name/Email form: required fields, invalid email format uses `role="alert"`;
    on success, a Toast says "Profile saved".
  - **T4** "Invite member" opens a Dialog with three fields; validation; on success, close the
    Dialog, add an "Invited" row, show the Toast "Invitation sent to <email>" and return focus to
    the trigger button.

- [x] Write the task contracts and acceptance tests; confirm they all fail on the baseline.
- [x] Write prepare/evaluate; get one T1 run working.
- [x] Commit `test(benchmark): add consumer task acceptance harness`.

### Task 6 — 8 agent runs, blind review and report

- [x] 4 tasks × 2 conditions (knowledge / package), one sub-agent per run, single turn, no follow-up
      questions.
- [x] After each run, run `bench-evaluate`, then dispatch a blind review (sees only diff +
      acceptance, not the condition).
- [x] Write the report: pass rate, signal averages, blind review scores, friction list, Wave 9
      ranking; update the roadmap.
- [x] Commit `feat(benchmark): record consumer agent runs and next-wave ranking`.

### Task 7 — CI, gates and docs close-out

**Files:** Modify `.github/workflows/ci.yml`, `package.json`, `README.md`, `AGENTS.md`,
`docs/roadmap.md`, `docs/quality/gates.md`; optional `PRODUCT.md`.

- [x] CI adds a `consumer` job: build → pack:verify → example install/typecheck/build/ssr/cli-smoke
      → React 18 rerun → Playwright chromium.
- [x] Update README, AGENTS, gates and roadmap.
- [x] Full acceptance commands pass; commit `chore(ci): gate consumer install, ssr and react 18` and
      `docs(roadmap): record consumer-first evidence`.

## Risks and rollback

- **knowledge's tsup dts fails**: switch to `tsc -p tsconfig.dts.json` and let tsup emit ESM only.
- **Nested workspace discovery misbehaves**: the example carries its own `pnpm-workspace.yaml`
  (`packages: []`); verified in a temporary directory that the nearest config wins. If CI bleeds
  into the root workspace, use a separate `.npmrc` in the example / `--ignore-workspace`.
- **Tarball transitive dependency resolution**: verified feasible with pnpm 12 overrides; if a CI
  version difference breaks it, list all 6 `file:` dependencies in the example `package.json` as
  well.
- **React 18 vs 19 type conflicts**: the matrix installs matching `@types/react@18`; if a 19-only
  API shows up, replace it or narrow the peer range (the latter needs user confirmation).
- **Benchmark contamination**: run copies live in `.artifacts/bench`, and the brief forbids reading
  the repository; the report states the "cannot be hard-isolated" limitation.
- **Lockfile instability across machines**: `pnpm pack` has been verified deterministic on the same
  machine; if `--frozen-lockfile` fails in CI, fall back to a normal install and list "pack
  determinism" as a follow-up.
- **CI timeout**: keep the consumer job separate, chromium-only and reuse the pnpm store cache.

## Assumptions

- The local machine and CI can reach the npm registry to install the example's React/Vite
  dependencies; `@kavo-ui/*` installs only from local tarballs.
- The example commits its lockfile; `.artifacts/pack` must exist before setup (setup does it
  automatically).
- The benchmark compares only the knowledge and package conditions and builds no Kavo-free control
  group; treat the conclusions as directional.
- This wave does not handle npm publishing, MCP, the registry, project-level validate or stable
  manual evidence.
