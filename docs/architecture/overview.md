# Kavo architecture overview

## 1. Positioning

Kavo is an **Agent-native production-grade UI system**:

- Components are carefully designed and maintained by people.
- Pages are reliably composed by agents.
- Component knowledge is not a documentation appendage but a core product capability that can be
  retrieved and verified.

The v0.1 pilot delivered Button, Field, Input, Tabs, Dialog and the confirmation pattern, and proved
the whole Runtime + Knowledge + Verification architecture. The Base UI Parity Program (Wave 0–6) is
closed: it covers Base UI's 37 components and 4 utilities per
`packages/knowledge/parity/base-ui.json`; Wave 7 added 7 Kavo-specific app-layer components and
registered them in the ledger's `extensions`.

## 2. Layered model

| Layer           | Package                             | Responsibility                                                                                           |
| --------------- | ----------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Kernel          | `@kavo-ui/core`                     | framework-neutral DOM: focus / layer / portal / presence / roving focus / id / events                    |
| Contracts       | `@kavo-ui/primitives`               | accessibility contracts: roles, ARIA relations, keyboard semantics, stable `data-*`; renders no elements |
| Design System   | `@kavo-ui/tokens`, `@kavo-ui/react` | DTCG tokens, React bindings (`/unstyled`), Ink & Cobalt theme, styles, variants                          |
| Knowledge       | `@kavo-ui/knowledge`                | Zod/JSON Schema, manifest, guide, API extraction, Base UI parity ledger and validation                   |
| Agent Interface | `@kavo-ui/cli`, `skills/kavo-ui`    | retrieval, install/check, parity report, agent workflows                                                 |

`@kavo-ui/cli` and Storybook both consume the same `knowledge.json`; future MCP and Registry should
too.

### Package naming

The npm scope is uniformly `@kavo-ui`, and the main entry for styled components is
`@kavo-ui/react`. The `kavo` brand prefix stays on runtime surfaces that are not npm scopes:
`--kavo-*` custom properties, `kavo-*` classes, `@layer kavo.*`, `data-kavo-theme`, the `kavo` CLI
command and the `kavo-ui` skill name. Directory names match package names.

| Directory             | Package               | Notes                                                          |
| --------------------- | --------------------- | -------------------------------------------------------------- |
| `packages/core`       | `@kavo-ui/core`       | internal package; may later ship with primitives or be inlined |
| `packages/primitives` | `@kavo-ui/primitives` | accessibility contracts (prop getters, no rendering)           |
| `packages/tokens`     | `@kavo-ui/tokens`     | DTCG tokens, themes and CSS variables                          |
| `packages/react`      | `@kavo-ui/react`      | main entry for styled components, includes `./styles.css`      |
| `packages/knowledge`  | `@kavo-ui/knowledge`  | schemas, manifests, guides and generated output                |
| `packages/cli`        | `@kavo-ui/cli`        | the `kavo` command, consumes `knowledge.json`                  |
| `apps/storybook`      | `@kavo-ui/storybook`  | private workshop, not published                                |

## 3. Package dependencies

```text
tokens
core
primitives ──> core
react ────────> primitives, core
knowledge ───> (dev) react, primitives, core
cli ─────────> knowledge
storybook ───> tokens, react, primitives, knowledge
tests ───────> storybook (runtime)
```

All packages are `private: true` in v0.1 and are not published to npm. `@kavo-ui/core` is an
internal package; in the future it is either published or inlined into primitives. Neither core nor
primitives depends on any framework: the React bindings are concentrated in
`packages/react/src/runtime` (hooks) and `packages/react/src/unstyled` (rendering), and neither is
exposed publicly.

The package entry for `@kavo-ui/knowledge` is `dist/index.js` (the runtime for schema, parity,
validate, search, render and trace); `extractApi` and `loadKnowledgeSources` are repository
build-time tools and are no longer exported from the root entry, so that
`react-docgen-typescript` does not end up in the consumer runtime.

## 4. Data flow

```text
DTCG tokens ──build──> CSS variables (with references) / tokens.json / TS types / tailwind.css
UI + Primitives source ──react-docgen-typescript──> generated API data
manifest + guide + examples + API data ──knowledge build──> knowledge.json
Base UI scenario ledger + Kavo manifest ──validate──> parity.json
knowledge.json / parity.json ──> CLI / Storybook / future MCP / future Registry
packages build ──pnpm pack──> .artifacts/pack/*.tgz ──file: overrides──> examples/console

stories + tests + manual evidence ──verification──> kavo validate ──> quality gates
```

Key principles:

1. **API is not hand-written.** The manifest does not store props; props are extracted from
   TypeScript source.
2. **Knowledge has a single source.** Docs, CLI and future MCP all read `knowledge.json`.
3. **Evidence is traceable.** Every `must` behavior has a testId, and the CLI can prove it appears
   in a test file.

## 5. Technical decisions

| Topic                | Decision                                                                                                                             |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Primitive            | self-built Interaction Runtime + self-built components; Base UI/React Aria are reference only                                        |
| Parity               | scenario parity rather than API cloning; a ledger of 37 components + 4 utilities; no Base UI runtime dependency                      |
| Framework neutrality | zero framework dependencies in the kernel and contract layer; React bindings live in `@kavo-ui/react`, Vue reuses the same contracts |
| Multi-framework      | the architecture is ready, the Vue binding waits for real users; see `framework-strategy.md`                                         |
| Styling              | native CSS + CSS Variables + Cascade Layers; components do not depend on Tailwind                                                    |
| Token                | three-layer DTCG JSON: primitive / semantic / component                                                                              |
| Theme                | `data-kavo-theme="light"` / `"dark"`, switched by CSS variables                                                                      |
| Component API        | compound parts; consistent controlled naming; stable `data-*`                                                                        |
| Polymorphism         | no `asChild` / polymorphic API in v0.1                                                                                               |
| Documentation        | Storybook as the component workshop and state gallery; strategy documents live in `docs/`                                            |
| Verification         | Vitest + Testing Library + Playwright + axe + ARIA snapshot + manual VoiceOver                                                       |
| Release              | no release this round; components ship via npm, Patterns/Blocks later via a shadcn-compatible Registry                               |

## 6. Boundaries

- Modern evergreen browsers: OKLCH, CSS Layers, `inert`, CSS Nesting.
- Portal theme inheritance depends on a global theme scope; the limits of subtree themes + Portal
  are documented.
- Components do not force Geist to be installed; consumers can replace `--kavo-font-sans`.
- Visual regression runs locally only and is not a CI gate; ARIA snapshot, axe,
  keyboard/focus, RTL/forced-colors/reduced-motion run in CI.
- APG is a guidance pattern, not production code; WCAG 2.2 AA is the target, and certification is
  not claimed.
