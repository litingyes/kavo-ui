# Kavo UI initialization implementation plan

- Date: 2026-11-30
- Status: Approved
- Design record: `docs/superpowers/specs/2026-11-30-kavo-ui-initialization-design.md`

## Execution principles

- Execute strictly in Phase 0 → 10 order; run the verification commands at the end of each Phase.
- Fix failures first; do not silently degrade and do not skip tests.
- Local Conventional Commits; do not push and do not publish.
- Handle generated artifacts (tokens dist, knowledge dist, schema JSON) as planned: commit schema
  JSON and ignore dist.

## Phase 0 — Design record

- [x] Design record `docs/superpowers/specs/2026-11-30-kavo-ui-initialization-design.md`
- [x] Implementation plan (this file)
- [x] `AGENTS.md` draft
- [x] `README.md` draft

## Phase 1 — Workspace and toolchain

- [x] root `package.json`, `pnpm-workspace.yaml`, `.npmrc`, `.nvmrc`, `.editorconfig`, `.gitignore`
- [x] `tsconfig.json` / `tsconfig.build.json`
- [x] `eslint.config.js`, Prettier config
- [x] `vitest.config.ts`, `vitest.setup.ts`, `playwright.config.ts`
- [x] Skeleton for each package and `tsup.config.ts`
- [x] Install dependencies and pass the empty-skeleton check

## Phase 2 — Design Tokens

- [x] DTCG primitive / semantic / dark / component token files
- [x] Build script (aliases, cycle detection, CSS/JSON/TS/Tailwind output)
- [x] Token and contrast tests

## Phase 3 — Interaction Runtime

- [x] state / events / refs / id / dom / focus / layer / portal / scroll lock / presence / collection / roving focus
- [x] StrictMode, nested layer, focus restore, scroll lock and presence tests

## Phase 4 — Knowledge Schema

- [x] Zod component / pattern schema
- [x] Generate Draft 2020-12 JSON Schema
- [x] Zod + Ajv bidirectional validation tests

## Phase 5 — Primitives

- [x] Button, Field, Input, Tabs and Dialog primitives
- [x] Controlled/uncontrolled, keyboard, ARIA association, focus restore and nested Dialog tests

## Phase 6 — UI

- [x] Ink & Cobalt styles, states and stories for five components
- [x] CSS layers, RTL, reduced-motion, forced-colors
- [x] Component tests

## Phase 7 — Knowledge / CLI

- [x] 5 component manifests + guides + examples
- [x] confirmation pattern manifest + guide + example
- [x] API extraction, `knowledge.json`, Zod/Ajv validation
- [x] CLI list/search/inspect/validate --trace
- [x] Traceability tests

## Phase 8 — Storybook and docs

- [x] Storybook 10 config, themes and a11y addon
- [x] Foundations/Architecture/Knowledge/Quality MDX
- [x] English architecture/design/quality/roadmap documents
- [x] `PRODUCT.md` / `DESIGN.md`
- [x] `skills/kavo-ui/SKILL.md`
- [x] `README.md`

## Phase 9 — Browser and a11y

- [x] Interaction, keyboard, axe, ARIA snapshot, adapt and visual tests
- [x] Manual checklist and a11y matrix
- [x] Chromium/Firefox/WebKit/mobile-webkit pass

## Phase 10 — CI and final verification

- [x] `.github/workflows/ci.yml`
- [x] Full verification commands pass
- [x] Local commit sequence complete, `git status` clean

## Acceptance commands

```bash
pnpm install
pnpm tokens:build
pnpm knowledge:schemas
pnpm knowledge:build
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm build-storybook
pnpm test:browser
pnpm test:a11y

pnpm kavo list
pnpm kavo inspect dialog
pnpm kavo inspect dialog --json
pnpm kavo search "confirmation"
pnpm kavo validate --trace
```

## Verification results (2026-12-01)

| Command                      | Result                                                             |
| ---------------------------- | ------------------------------------------------------------------ |
| `pnpm typecheck`             | Pass                                                               |
| `pnpm lint`                  | Pass                                                               |
| `pnpm test`                  | 138 tests / 25 files                                               |
| `pnpm build`                 | 5 packages build successfully                                      |
| `pnpm build-storybook`       | Pass (includes the a11y addon)                                     |
| `pnpm build-storybook:test`  | Pass (test build)                                                  |
| `pnpm test:browser`          | 227 passed / 29 skipped (Chromium, Firefox, WebKit, mobile-webkit) |
| `pnpm kavo validate --trace` | 6 entries, 46 must behaviors, 0 missing                            |

Manual VoiceOver/Safari evidence is not recorded yet; components remain beta.
