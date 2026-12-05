# Wave 8 — Consumer First design record

- Date: 2026-12-04
- Status: Approved
- Prerequisite: Wave 0–7 complete; 44 components beta, 2 patterns experimental;
  `kavo validate --trace` and `kavo parity --strict` all green
- Implementation plan:
  [`docs/superpowers/plans/2026-12-04-consumer-first.md`](../plans/2026-12-04-consumer-first.md)

## 1. Intent and why

Kavo's thesis has three claims: components are trustworthy, knowledge is searchable, and agents
can compose reliably. The first two have substantial automated evidence inside the repository;
the third has no task-level evidence yet, and the system has never been consumed by code outside
the repository.

This step must answer three questions:

1. Can the real packed artifacts be installed, built and server-rendered in a clean project?
2. Does the consumer CLI (`list/search/inspect/parity`) work? Where would it mislead agents?
3. In the same app and the same task set, is the agent's output better with "Kavo knowledge" than
   with "only packages and types"? Where is the friction?

Only with these three answers do the later decisions on release, MCP, pattern breadth and stable
ordering have a basis.

## 2. Current-state evidence

Verified:

- `pnpm kavo validate --trace` and `pnpm kavo parity --strict` pass; 44 components beta, 2
  patterns experimental; 613 Vitest, 2304 Playwright, 163 axe, 30 ARIA snapshots.
- There is no `examples/` or any external consumer; all packages are `private: true`; there is no
  evidence for SSR, React 18 or tarball installation.

Reproduced in practice:

- `@kavo-ui/knowledge`'s `exports["."]` points to `./src/index.ts`, but `files` contains only
  `dist` and `schema`. Installing the packed CLI reports
  `ERR_MODULE_NOT_FOUND .../knowledge/src/index.ts` directly.
- `exports["./parity.json"]` points to `./parity/base-ui.json`, which is not in the tarball;
  `kavo parity` fails on the consumer side.
- The manifest after `pnpm pack` keeps `private: true`; this wave does not publish, and it is
  logged as a v0.2 blocker.
- Reverse verification: the packed `@kavo-ui/react` + `tokens` can be installed in a standalone
  project and server-rendered, passing on both React 19 and 18.3; pnpm 12 can use `overrides` in
  `pnpm-workspace.yaml` to resolve `file:` tarballs as transitive dependencies.

## 3. Alternatives and trade-offs

### A. Consumer first: tarball verification + standalone app + agent benchmark (chosen)

- Content: static tarball contract → a two-page standalone app → 4 tasks × 2 conditions of agent
  benchmarking → friction list → Wave 9 ranking.
- Pros: directly verifies the only core claim without evidence; packaging defects surface before
  release; results can be rerun.
- Cost: must maintain an example app; the benchmark sample is small, so conclusions are
  directional only.

### B. Release-ready v0.2: changesets, remove private, publish config, npm org

- Pros: makes the packages genuinely installable.
- Why not: publishing without consumer evidence would expose packaging/API/doc defects at the
  cost of real users. This wave only does B's packaging and installation verification; public
  release waits for the next wave.

### C. Stable core components: manual VoiceOver + polish

- Pros: the strongest credibility narrative.
- Why not: manual evidence has a cost, and composition patterns would need rework after consumer
  exposure; consume first, then stable.

### D. Page pattern breadth: Settings Form, CRUD, Onboarding, Command palette, DatePicker

- Pros: directly expands page capability.
- Why not: we do not yet know what agents lack in real tasks; measure first, and avoid continuing
  to pile up "isolated components".

### E. Agent interface: MCP, `kavo init`, project-level validate, registry

- Pros: closest to the "Agent-native" positioning.
- Why not: depends on the release and consumer path; first measure consumer CLI/knowledge
  friction, so MCP knows what to expose.

## 4. Decision

Choose A. B's packaging/installation verification is folded into this wave; C, D and E are
ranked after this wave's report. This wave adds no components, does not publish and does not mark
anything stable.

## 5. Goals and non-goals

**Goals**

- `@kavo-ui/knowledge` has a real runtime entry, and the packed CLI works on the consumer side.
- The standalone app installs only from tarballs and passes build, SSR, React 18 and browser
  verification.
- 4 tasks × 2 conditions for 8 agent runs, producing results, blind reviews and a friction list.
- Update the roadmap with the Wave 9 candidate ranking.

**Non-goals**

- npm publish, MCP/registry, project-level validate, manual stable evidence, docs site, Vue,
  visual redesign.

## 6. Constraints

- Node 26, pnpm 12.23.0, TS 6.0.3.
- Do not change the React component public API / parts / `data-kavo-*` contract; do not change
  tokens.
- All packages stay `private: true`.
- The example is not in the root workspace; it installs only from `.artifacts/pack/*.tgz`.
- Existing gates stay green; generated artifacts are not committed.

## 7. Success metrics

- The 6 packages' tarball contract has 0 errors; the CLI's consumer-mode
  `list/inspect/search/parity` work, and `validate` gives a clear boundary notice.
- Example `typecheck/test/build/ssr` + React 18 pass; consumer Playwright light/dark axe has 0
  violations and 320px has no overflow.
- All 8 runs are recorded; the report contains pass rate, reuse/style signals, blind review
  scores, ≥3 friction items and the Wave 9 ranking.
- All gates rerun green.

## 8. Risks

- tsup dts fails → switch to `tsc` for declaration builds.
- Nested workspace or tarball transitive-dependency resolution differences → the example lists
  all 6 `file:` dependencies as a fallback.
- React 18 type conflict → match `@types/react@18`; if a 19-only API exists, replace it rather
  than narrowing the peer range.
- Benchmark contamination → isolated run copies + brief constraints + limitations stated in the
  report.
- Small sample → directional conclusions only; no claims of statistical significance.

## 9. Room left for implementers

- The example app's business domain, page information architecture and visual details.
- The specific acceptance assertions and scoring dimensions of the benchmark tasks.
- The organization of the run scripts; only artifacts, evidence format and gates need to be
  consistent.
