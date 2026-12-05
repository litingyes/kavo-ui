# Kavo UI

**An Agent-native Design System.** Beautifully crafted components. Structured design knowledge. Reliable AI-generated interfaces.

Kavo is UI infrastructure for the AI era: components are carefully designed and maintained by people, and pages are reliably composed by agents.

> Current status: **Wave 9C complete**. 44 components (37 Base UI parity + 7 Kavo-specific app
> surfaces) are all beta; 5 patterns (Confirmation, Data Table, Select Field, Dialog Form, Table
> Selection) are experimental. Packaging and tarball installation, the standalone consumer app, SSR,
> React 18 and the consumer CLI are proven; guides and examples are embedded in `knowledge.json`, so
> `kavo inspect` can read them directly after installation; the 4-task × 2-condition agent pilot
> passed 8/8 acceptance runs. The next major workstream is in
> [`docs/roadmap.md`](docs/roadmap.md). `pnpm kavo parity --strict` remains 0 planned / 0
> partial; stable requires manual VoiceOver evidence. The coverage ledger is in
> [`packages/knowledge/parity/base-ui.json`](packages/knowledge/parity/base-ui.json); scope and
> exclusions are in [`docs/parity/base-ui.md`](docs/parity/base-ui.md).

## Four-layer model

| Layer           | Contents                                                                                 | Packages                               |
| --------------- | ---------------------------------------------------------------------------------------- | -------------------------------------- |
| Runtime         | Framework-neutral DOM kernel + accessibility contracts (roles, ARIA, keyboard, `data-*`) | `@kavo-ui/core`, `@kavo-ui/primitives` |
| Design System   | React bindings (`/unstyled`), Ink & Cobalt visuals, components, themes                   | `@kavo-ui/tokens`, `@kavo-ui/react`    |
| Knowledge       | Component/Pattern Schema, manifests, API, validation                                     | `@kavo-ui/knowledge`                   |
| Agent Interface | CLI, Skill, AGENTS.md; MCP as a future consumer                                          | `@kavo-ui/cli`, `skills/kavo-ui`       |

`@kavo-ui/primitives` contains no React and renders no elements: it is the single source of truth for
accessibility contracts. Rendering is done by `@kavo-ui/react` (the `/unstyled` subpath) or a future
Vue binding. See
[`docs/architecture/framework-strategy.md`](docs/architecture/framework-strategy.md) for the
decision record.

## Quick start (in this repository)

```bash
pnpm install
pnpm build
pnpm pack:verify        # pack and verify exports/bin/files
pnpm tokens:build
pnpm storybook          # http://127.0.0.1:6006
pnpm check              # Oxlint + Oxfmt + landmines
pnpm test               # Vitest
pnpm build-storybook:test
pnpm test:browser       # Playwright (CI uses a static Storybook)
VISUAL=1 pnpm test:browser -- tests/browser/visual.spec.ts   # local pixel baselines
pnpm --dir examples/console run setup   # install the consumer example from tarballs
pnpm test:consumer      # consumer app browser a11y/style/320px checks
pnpm visual:capture     # capture model review screenshots (light/dark)
CAPTURE_COMPONENTS=card,table pnpm visual:capture   # re-capture only the named components
# Or run everything with: pnpm test:browser:ci
```

CLI:

```bash
pnpm kavo list
pnpm kavo inspect dialog
pnpm kavo inspect dialog --section guide,examples
pnpm kavo search "confirmation"
pnpm kavo validate --trace
pnpm kavo parity --strict
pnpm kavo parity --missing
```

## Consumer example (Wave 8)

[`examples/console`](examples/console/README.md) is a standalone pnpm project **outside the root
workspace**. It does not resolve workspace source; it installs from `.artifacts/pack/*.tgz`, proving
the real consumer path:

```bash
pnpm build
pnpm pack:verify
pnpm --dir examples/console run setup
pnpm --dir examples/console run check:install
pnpm --dir examples/console run typecheck
pnpm --dir examples/console run build
pnpm --dir examples/console run ssr
pnpm --dir examples/console run cli:smoke
pnpm test:consumer
```

The agent pilot design, the eight run results, the blind reviews and the friction list are in
[`docs/benchmarks/2026-12-04-consumer-first.md`](docs/benchmarks/2026-12-04-consumer-first.md).

## Verification status (Wave 9C)

| Item                | Result                                                                                                                                                                                                            |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TypeScript          | `tsc --noEmit` passes                                                                                                                                                                                             |
| Vite+ `vp check`    | Oxlint + Oxfmt + landmines pass                                                                                                                                                                                   |
| Vitest              | 636 tests / 152 files                                                                                                                                                                                             |
| Playwright          | 2400 tests: 1997 passed / 403 skipped (Chromium, Firefox, WebKit, mobile-webkit)                                                                                                                                  |
| axe                 | 169 component/pattern scans (light/dark), zero violations                                                                                                                                                         |
| ARIA snapshot       | 30 scenarios: Dialog, Tabs, Field, Form, selection controls, disclosure, Tooltip, Popover, PreviewCard, Select, Menu (including submenus), Combobox, NavigationMenu, Toast, Drawer, Table, Pagination, Breadcrumb |
| Knowledge trace     | 44 components + 5 patterns; 313 behaviors (243 `must`), 0 missing                                                                                                                                                 |
| Token               | 241 tokens, including light/dark contrast tests                                                                                                                                                                   |
| Visual contract     | 44 components × light/dark computed-style; native control hiding, focus rings, theme surfaces, story console sweep                                                                                                |
| Model visual review | 44/44 pass; 88 light/dark screenshots (`packages/knowledge/evidence/visual/`); reviewer `model:deepseek-v4.1-flash`                                                                                               |
| Base UI parity      | 37 covered / 0 partial / 0 planned + 7 extensions; `pnpm kavo parity --strict`                                                                                                                                    |
| Packaging contract  | 6 packages; exports/bin/files 0 errors; 0 workspace/file protocol leftovers                                                                                                                                       |
| Consumer app        | `examples/console`: tarball install, SSR, React 18.3, consumer Playwright (light/dark axe 0, no 320px overflow)                                                                                                   |
| Agent pilot         | 8/8 acceptance runs; blind review knowledge 4.25 / package 3.75; friction and Wave 9 ranking in the benchmark report                                                                                              |

Every beta component passes the automated visual contract (`verification.visual: true`) and a model
screenshot review (`verification.visualReview`, 44/44 pass), but manual VoiceOver/Safari evidence is
not recorded, so all 44 components stay **beta** and are not labeled stable; the 5 patterns are
experimental. Knowledge statistics after Wave 9C: 44 components + 5 patterns, 313 behaviors (243
`must`), 0 missing; guides and example source are embedded in `knowledge.json`, and `kavo inspect`
emits `## Guide` / `## Recipe` plus code blocks by default. `covered` means the parts/scenarios in
the ledger are covered; exclusions such as Menu top-level hover, multi-select/chips, async, toast
priority/limit, and drawer swipe/snap are recorded item by item in the ledger, never silently
skipped. Wave 7's Card/Badge/Skeleton/Empty/Table/Pagination/Breadcrumb do not change the 37-item
Base UI coverage conclusion; they are only registered under `extensions`.

## Design principles

- **Native first**: form controls use native HTML; composite/overlay components use ARIA composition
  and never downgrade interactive elements to `div`.
- **Contract before implementation**: `aria-*`, `data-*` and keyboard semantics live only in
  `packages/primitives`; framework layers must not reimplement them.
- **Tokens are the single source of truth**: components do not hard-code colors; Tailwind is only an
  optional adapter.
- **Knowledge is verifiable**: every `must` accessibility behavior has a testId, provable with
  `kavo validate --trace`.
- **Complete states**: every Appearance / Interaction / Data state needs a story and a test.
- **No unearned stable**: **stable** requires automated plus manual VoiceOver evidence.

## Documentation

- Design record: `docs/superpowers/specs/2026-11-30-kavo-ui-initialization-design.md`
- Base UI parity: `docs/parity/base-ui.md`, `docs/superpowers/plans/2026-12-02-base-ui-parity.md`
- Wave 7 App Surfaces: `docs/superpowers/plans/2026-12-04-app-surfaces.md`
- Wave 8 Consumer First: `docs/benchmarks/2026-12-04-consumer-first.md`, `docs/superpowers/plans/2026-12-04-consumer-first.md`
- Wave 9A/9B composition blockers: `docs/superpowers/specs/2026-12-05-composition-blockers-design.md`
- Wave 9C knowledge shipping and recipes: `docs/superpowers/specs/2026-12-05-knowledge-recipes-design.md`, `docs/superpowers/plans/2026-12-05-knowledge-recipes.md`
- Architecture: `docs/architecture/`
- Design language: `docs/design/foundations.md`
- Quality gates: `docs/quality/gates.md`
- Delivery standard and visual acceptance: `docs/quality/delivery-standard.md`
- Visual audit: `docs/quality/visual-audit.md`
- Roadmap: `docs/roadmap.md`
- Agent guides: `AGENTS.md`, `skills/kavo-ui/SKILL.md`
- Product and design: `PRODUCT.md`, `DESIGN.md`

## License

MIT © 2026 Liting
