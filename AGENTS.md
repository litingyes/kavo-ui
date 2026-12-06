# AGENTS.md

Repository-level guidance for humans and coding agents working on Kavo UI.

## What this repo is

Kavo is an agent-native UI system. It has four layers:

1. `@kavo-ui/core` + `@kavo-ui/primitives` — framework-neutral DOM kernel and accessibility contracts.
2. `@kavo-ui/tokens` + `@kavo-ui/react` — design tokens, themes, and React components (styled entry plus `/unstyled` bindings).
3. `@kavo-ui/knowledge` — schemas, manifests, guides, generated API data, and the Base UI parity
   ledger.
4. `@kavo-ui/cli` + `skills/kavo-ui` — agent-facing retrieval and validation.

## Commands

```bash
pnpm install
pnpm pack:verify
pnpm --dir examples/console run setup
pnpm test:consumer
pnpm tokens:build
pnpm knowledge:schemas
pnpm knowledge:build
pnpm typecheck
pnpm check
pnpm check:fix
pnpm lint
pnpm lint:consumer                    # after examples/console setup; resolves packed tarballs
pnpm format
pnpm format:check
pnpm staged
pnpm hooks:enable
pnpm hooks:status
pnpm test
pnpm test:a11y
pnpm test:browser
pnpm test:browser:ci
VISUAL=1 pnpm test:browser -- tests/browser/visual.spec.ts
pnpm visual:capture
pnpm build
pnpm build-storybook
pnpm build-storybook:test
pnpm storybook
pnpm kavo <command>
pnpm kavo parity
pnpm kavo parity --missing
```

## Tooling

- Formatting, linting, and static checks run through Vite+ (`vite.config.ts`). Do not add ESLint or Prettier configs or dependencies.
- `pnpm check` runs Oxfmt, Oxlint, and type-aware lint rules. `pnpm typecheck` remains the authoritative TypeScript gate.
- `pnpm install` installs the Git hook dispatcher (`vp config --no-agent`); commits run `vp staged` from `.vite-hooks/pre-commit`.
- `@interfere/landmines` rules are errors. Do not reintroduce fixed sleeps, test retries, module mocks, or conditional assertions to make a test pass; fix the signal or the dependency instead.
- Generated schema is excluded from formatting. Never hand-edit `packages/knowledge/schema/*`; regenerate with `pnpm knowledge:schemas`.

## Consumer example

`examples/console` is a standalone pnpm project (it is not in `pnpm-workspace.yaml`). It installs
the built packages as tarballs from `.artifacts/pack`, so it proves the consumer path instead of
resolving workspace source. Keep it that way:

```bash
pnpm build
pnpm pack:verify                      # packs 6 packages and checks exports/bin/files
pnpm --dir examples/console run setup # writes tarball overrides and installs
pnpm --dir examples/console run check:install
pnpm lint:consumer                    # type-aware lint after the tarball install
pnpm --dir examples/console run typecheck
pnpm --dir examples/console run test
pnpm --dir examples/console run build
pnpm --dir examples/console run ssr
pnpm --dir examples/console run cli:smoke
pnpm test:consumer                    # Playwright + axe against the built app
```

The example's `package.json` pins the package versions; bump both it and the tarball overrides with
`pnpm --dir examples/console run setup` when the workspace version changes.

## Browser tests

- Playwright browsers live in `node_modules/.playwright-browsers` locally. Install with
  `PLAYWRIGHT_BROWSERS_PATH=node_modules/.playwright-browsers pnpm exec playwright install chromium firefox webkit`.
- Run against a test Storybook build: `pnpm build-storybook:test && pnpm test:browser`. The test build
  disables the Storybook a11y addon because its in-preview axe run crashes Firefox on some Dialog
  stories; Playwright runs axe itself, so the gate is not weakened.
- WebKit headless only tabs to buttons with Option+Tab. Tests use `pressTab` in `tests/browser/utils.ts`.
- Firefox in restricted local sandboxes needs the sandbox prefs in `playwright.config.ts`; CI does not.

## Rules

- **Knowledge first.** Before building a component, inspect the manifest and guide in `packages/knowledge/components/`.
- **Do not reimplement an existing component.** Use `@kavo-ui/react` (styled), `@kavo-ui/react/unstyled` (unstyled React), or `@kavo-ui/primitives` (framework-neutral contracts).
- **Accessibility lives in the contract.** Roles, ARIA relations, keyboard semantics and state data attributes belong in `packages/primitives/src/<id>/contract.ts`. A framework package may only add rendering, refs, lifecycle and styling. Never hand-write an `aria-*` or `data-kavo-*` attribute in a framework component.
- **Use tokens.** No raw colors, radii, shadows, or durations in component CSS when a token exists.
  `pnpm test` fails on raw values; use a documented waiver in `style-waivers.ts` instead of bypassing
  the check.
- **Token aliases stay aliases.** Reuse a value with a DTCG reference (`{color.neutral.50}`), never a
  copied literal; the build emits `var(--kavo-*)` so runtime overrides compose. Tailwind exposure is
  declared with `$extensions.kavo.tailwind` on the token, not a code map. The pipeline decision is
  ADR 0003 in `docs/architecture/token-pipeline.md`.
- **Style hooks come from contracts.** Component CSS selects `kavo-*` classes emitted by the styled
  layer or `data-kavo-*` attributes from `packages/primitives/src/<id>/contract.ts`. Never style a
  class that no source file emits; the static style contract fails on orphans and unstyled hooks.
- **Stories demonstrate every part.** `pnpm kavo validate` fails when an anatomy part never appears
  in the story file. Optional parts count too; waive deliberately with `verification.partWaivers`.
- **Visual acceptance is a gate.** beta requires `verification.visual: true` (automated contract);
  stable requires a passing `verification.visualReview`. Visual review is a model screenshot review:
  `pnpm visual:capture`, then judge `packages/knowledge/evidence/visual/<id>/*.png` against the VD
  checklist. The standard is `docs/quality/delivery-standard.md`.
- **Keep visual baselines local.** Pixel snapshots are Chromium-only and gitignored; CI compares
  computed styles through `tests/browser/style.spec.ts`.
- **Use native HTML first.** No `div role="button"`; no ARIA that duplicates native semantics.
- **Every behavior has a test.** Add the behavior id to the manifest and a matching test id.
- **Accessibility is a gate, not a checkbox.** axe is necessary but not sufficient; keyboard, focus, ARIA snapshot, and manual evidence matter.
- **Update the manifest with the code.** If a prop, state, data attribute, or behavior changes, update `component.json`, `guide.mdx`, stories, and tests in the same change.
- **Update the parity ledger with the component.** Move the relevant entry in `packages/knowledge/parity/base-ui.json` from `planned` to `partial`/`covered`, record gaps and deliberate exclusions, and run `pnpm kavo parity`.
- **Base UI scope vs Kavo extensions.** Components outside the Base UI snapshot go in the ledger's `extensions` array with a reason; `kavo parity` maps them by id, and `kavo validate` rejects any component that is unmapped.
- **Do not hand-edit generated files.** `packages/knowledge/schema/*.schema.json`, `packages/tokens/dist/*`, and `packages/knowledge/dist/*` are generated. Change the source schema or token JSON instead.
- **Do not use `asChild` or polymorphic APIs in v0.1.** Compose with explicit parts.
- **Do not mark a component `stable` without manual VoiceOver evidence.**

## Package conventions

- All packages are `private: true` in v0.1.
- npm scope is `@kavo-ui`; the styled component entry is `@kavo-ui/react`. Create the `@kavo-ui` npm org before the first publish.
- Public packages: `@kavo-ui/tokens`, `@kavo-ui/react`, `@kavo-ui/primitives`, `@kavo-ui/knowledge`, `@kavo-ui/cli`.
- Internal: `@kavo-ui/core`.
- The brand prefix `kavo` stays on runtime surfaces that are not npm scopes: `--kavo-*` custom properties, `kavo-*` classes, `@layer kavo.*`, `data-kavo-theme`, the `kavo` CLI command, and the `kavo-ui` skill name.
- Package directories match package names (`packages/react` → `@kavo-ui/react`).
- React peer range: `^18.2.0 || ^19.0.0`.
- TypeScript 6.0.3 is pinned for a reproducible `tsc` / `tsrs` toolchain across the workspace.
- Use `forwardRef` for all public components.
- Stories live next to components in `packages/react/src/components/<name>/`.
- Component tests use `getByRole` / `getByLabelText`, never CSS class selectors for behavior.

## Adding a component

1. Add a manifest and guide under `packages/knowledge/components/<id>/`. Give the guide a
   `<Meta title="Components/<Name>/Guide" />` title so Storybook groups it with the component
   (patterns: `Patterns/<Name>/Guide`).
2. Add the framework-neutral contract under `packages/primitives/src/<id>/`: `contract.ts` (prop getters) plus `contract.test.ts` covering the state matrix.
3. Add the unstyled React binding under `packages/react/src/unstyled/<id>/`, using the contract's prop getters.
4. Add the styled component, CSS, stories, and tests under `packages/react/src/components/<id>/`.
5. Add the component to `packages/react/src/unstyled/index.ts` and `packages/react/src/index.ts`, and reference it from `packages/knowledge/components/<id>/component.json`.
6. Add browser coverage under `tests/browser/` and a `styleCases` entry in
   `tests/browser/style-contract.ts` (the visual contract fails when a manifest has no entry).
7. Update the matching entry in `packages/knowledge/parity/base-ui.json` (status, parts, scenarios, gaps); if the component is outside the Base UI snapshot, add an `extensions` entry with a reason instead.
8. Set `verification.visual: true`, add a visual review record when one exists, then run
   `pnpm kavo validate --trace` and `pnpm kavo parity`.

## Commit style

Conventional Commits, one logical change per commit. Do not push or publish unless explicitly asked.
