# Quality gates and release checklist

## 1. Quality levels

| Level        | Standard                                                                                                                                                                                             |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Experimental | Schema passes; source/guide present; API explorable                                                                                                                                                  |
| Beta         | Story file and exports present; at least one test file; axe enabled; `verification.visual: true`; every anatomy part has a story; every `must` behavior has a testId; keyboard/focus/ARIA tests pass |
| Stable       | Beta + model visual review `pass` + manual VoiceOver/Safari `pass` + every behavior traceable + RTL/forced-colors/reduced-motion/320px reflow evidence                                               |

All 44 components are currently beta; the five patterns confirmation, data-table, select-field,
dialog-form and table-selection are experimental. Every component passes the automated visual
contract and the model screenshot review; manual VoiceOver is not recorded yet, so nothing is
falsely marked stable.

## 2. Automated gates

```bash
pnpm tokens:build
pnpm knowledge:build
pnpm typecheck
pnpm check
pnpm test
pnpm build
pnpm build-storybook
pnpm test:browser
pnpm test:a11y
pnpm kavo validate --trace
pnpm kavo parity
pnpm build
pnpm pack:verify
pnpm --dir examples/console run setup --no-pack
pnpm --dir examples/console run typecheck
pnpm --dir examples/console run test
pnpm --dir examples/console run build
pnpm --dir examples/console run ssr
pnpm --dir examples/console run cli:smoke
pnpm test:consumer
```

| Layer              | Tool                               | Blocking condition                                                                                           |
| ------------------ | ---------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Type               | TypeScript                         | any error                                                                                                    |
| Static             | Vite+ (Oxlint + Oxfmt + landmines) | any error or formatting difference                                                                           |
| Token              | Vitest + culori                    | contrast below threshold                                                                                     |
| Visual style       | Vitest style contract              | class/attribute hook mismatch, raw colors/durations, unimported CSS, control geometry drift                  |
| Visual contract    | Playwright computed style          | native control visible, focus ring missing, typography/geometry not matching tokens, theme surface unchanged |
| Part coverage      | `kavo validate`                    | an anatomy part is not demonstrated in any story                                                             |
| Unit/component     | Vitest + Testing Library           | any failure                                                                                                  |
| Knowledge          | Zod + Ajv + trace                  | schema failure, missing file, missing story, testId not matched                                              |
| Parity             | Zod + `kavo parity`                | invalid ledger, missing Kavo mapping, planned/partial still present under `--strict`                         |
| Browser            | Playwright Chromium/Firefox/WebKit | any failure                                                                                                  |
| Accessibility      | axe-core                           | any violation of component-scoped rules                                                                      |
| ARIA               | `toMatchAriaSnapshot`              | snapshot mismatch                                                                                            |
| Adaptation         | Playwright                         | 320px horizontal scroll, RTL, forced-colors or reduced-motion failure                                        |
| Packaging contract | `pnpm pack:verify`                 | exports/bin/files targets not in the tarball, leftover workspace/file protocol                               |
| Consumer install   | standalone example + tarball       | resolves to workspace source, build/SSR/CLI failure                                                          |
| Consumer browser   | consumer Playwright + axe          | light/dark violation, 320px overflow, component styles not loaded                                            |

## 3. Review and manual gates

Before stable, the following must be completed:

- Model visual review: `pnpm visual:capture` generates light/dark screenshots, check them item by
  item against the VD checklist in `delivery-standard.md`, and write the conclusion into
  `visualReview`.
- Keyboard-only review (manual): Tab order, visible focus, no keyboard traps, Escape, Enter/Space.
- VoiceOver + Safari: names, roles, states, Dialog announcements, Tabs selection, error
  announcements.
- 200%/400% zoom; no horizontal scrolling at 320px width.
- Borders and focus visible under forced colors/high contrast.
- Dialog still opens and closes with reduced motion.
- RTL (where applicable) arrow keys and layout are correct.

Evidence is written into the manifest's `verification.a11y.manual`; the format is in
`manual-checklist.md`.

## 4. CI flow

```text
checkout
  → pnpm install --frozen-lockfile
  → pnpm typecheck
  → pnpm check
  → pnpm test (including traceability + contrast)
  → pnpm build
  → pnpm build-storybook:test
  → playwright install --with-deps chromium firefox webkit
  → pnpm test:browser (CI=1, static Storybook; axe/ARIA/keyboard/adapt)
  → pnpm kavo validate --trace
  → pnpm kavo parity --strict   # 0 planned / 0 partial; exclusions are in the ledger
```

Before commit, `.vite-hooks/pre-commit` runs `vp staged`, which checks only staged files; CI runs the
full `pnpm check`.

The difference between `build-storybook:test` and `build-storybook`:

- `build-storybook`: documentation build, includes the a11y addon, for humans to read.
- `build-storybook:test`: test build, a11y addon disabled. The addon runs axe automatically in the
  preview, which duplicates Playwright's axe and crashes the browser on some Dialog stories in
  Firefox; Playwright's axe scan is the actual gate.

- The automated visual contract (computed style, hook consistency, focus rings) enters CI; pixel
  baselines run only locally with `VISUAL=1` and are not committed.
- The consumer gate is a separate CI job: `pnpm pack:verify` → tarball install of the example →
  typecheck/test/build/SSR/CLI → consumer Playwright → React 18 matrix.
- ARIA snapshots enter CI.
- Manual evidence does not enter CI, but `kavo validate --strict` checks it before release.
- axe is not full compliance; do not write "zero violations" as "WCAG certified".

## 5. Pre-release checklist

- [ ] Every component's beta/stable status matches its evidence.
- [ ] Every beta component has `verification.visual` set to `true`; stable components have a
      `visualReview` `pass`.
- [ ] `kavo validate --trace` passes.
- [ ] The Storybook build passes; light/dark states are correct.
- [ ] Safari + VoiceOver spot check recorded (stable requires pass).
- [ ] Known limitations updated.
- [ ] `CHANGELOG`/version number updated (done at the release stage).
- [ ] No unfinished component is marked stable.
