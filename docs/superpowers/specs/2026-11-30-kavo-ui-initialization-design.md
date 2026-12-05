# Kavo UI initialization design record

- Date: 2026-11-30
- Status: Approved (v2, with the accessibility assurance system)
- Reference draft: `ChatGPT-Design Agent Native UI Kit-20261130-2202.md`
- Implementation plan: `docs/superpowers/plans/2026-11-30-kavo-ui-initialization.md`

## 1. Intent and why

Kavo is an **Agent-native, production-grade UI system**: components are carefully designed and
maintained by humans, and pages are reliably composed by agents. It has to solve two things at
once:

1. For human developers: components are mature, stable and polished enough to be used directly in
   real SaaS products.
2. For agents: components have searchable, understandable and verifiable knowledge, so agents do
   not have to reinvent Button, Dialog and Tabs every time.

The differentiation is not in "adding another MCP Server" or "writing another set of docs", but
in:

- Component quality (interaction, visuals, accessibility, responsiveness, engineering).
- Component knowledge (intent, constraints, composition, state matrix, anti-patterns).
- Quality verification (after an agent generates a page, it can check whether it meets the Kavo
  standard).
- Continuous evolution (components, knowledge, examples and tests share one definition).

## 2. Goals and non-goals

### Goals

- Establish a pnpm monorepo that can be maintained long term.
- Establish a three-tier DTCG token structure and the Ink & Cobalt theme.
- Build the Interaction Runtime in house and deliver five beta components: Button, Field, Input,
  Tabs and Dialog.
- Establish Component / Pattern Knowledge Schema v0.1, with API generated from TypeScript source.
- Provide the `kavo` CLI (list/search/inspect/validate --trace) and
  `skills/kavo-ui/SKILL.md`.
- Establish a verification system with Storybook, Vitest, Playwright, axe and ARIA snapshots.
- Establish traceable tests and an evidence format for every `must` accessibility behavior.

### Non-goals (this wave)

- No Select, Combobox, DatePicker, DataTable, Checkbox, Switch, RadioGroup, Accordion, Popover,
  Tooltip or DropdownMenu.
- No MCP Server, Registry publishing, npm publishing, Changesets or standalone docs site.
- No `asChild` / full polymorphic API.
- No visual regression CI gate.
- No real-device / NVDA / TalkBack automation.
- No multi-framework version.

## 3. Options and trade-offs

### Primitive strategy

- A. Wrap Base UI: fast, but the public API/behavior would be shaped by upstream.
- B. Build the Interaction Runtime and components in house: more work, but we own the contract,
  visuals, knowledge and tests.
- C. Provide only a protocol and let agents generate: flexible, but quality and consistency
  cannot be guaranteed.

**Choose B.** Base UI / React Aria are reference implementations only and do not become runtime
dependencies. Dialog is this wave's stress test of the Runtime; Select/Combobox is the decision
point for whether the next wave needs a more complete Kernel.

### Styling system

- A. Tailwind-first: fast to develop, but component implementation is coupled to the Tailwind
  version/config.
- B. SCSS: strong preprocessing, but runtime theming and CSS variables matter more.
- C. Native CSS + CSS Variables + Cascade Layers: components stay decoupled from the consumer's
  stack.

**Choose C.** Tokens are the single source of truth; Tailwind only outputs an optional adapter
layer; no SCSS.

### Distribution

Components ship as npm packages (published later); Patterns/Blocks go through a
shadcn-compatible Registry. In this wave all packages are `private: true` and are not published.

### Documentation

Storybook serves as the component workshop, the state gallery and the entry point for
visual/a11y checks. Strategy documents live in `docs/`; component guides and API references are in
English.

## 4. Design decisions

- Brand working name: `kavo`; npm scope `@kavo-ui/*` (styled component entry `@kavo-ui/react`);
  CSS `kavo-` / `--kavo-*`; theme attribute `data-kavo-theme`. Corrected 2026-12-01: the `@kavo`
  scope belongs to kavo-labs, all packages move to `@kavo-ui`, and the brand prefix stays `kavo`.
- React 18.2+/19; TypeScript 6.0.3 (typescript-eslint peer `<6.1`); pnpm 12; Node 26.
- Visual: Ink & Cobalt. Cool neutrals, near-black primary actions, cobalt focus/link, Geist type,
  8px controls, restrained shadows.
- Three-axis state matrix: Appearance / Interaction / Data. Every state needs a story and a test.
- Consistent controlled naming: `value/defaultValue/onValueChange`,
  `open/defaultOpen/onOpenChange`.
- Style contract: `kavo-*` class + `data-state`, `data-disabled`, `data-loading`, `data-invalid`,
  `data-orientation`, `data-variant`, `data-size`.
- No `asChild`; Dialog.Trigger/Close reuse Button styles through `variant`/`size`.
- The knowledge schema is authored with Zod 4 and generates Draft 2020-12 JSON Schema; API is
  extracted by `react-docgen-typescript`.
- Quality levels: experimental / beta / stable; all components in this wave are beta, and none are
  falsely marked stable.

## 5. Accessibility assurance strategy

"Meeting a11y" is not "axe passes". This project's assurance is:

1. Every `must` behavior has a source, level and testIds in the manifest.
2. `kavo validate --trace` can prove that the testIds exist in the declared test files.
3. Real-browser keyboard/focus/ARIA tests pass.
4. Every canonical story has zero violations for component-related axe rules in light/dark.
5. ARIA snapshots are stable.
6. RTL, forced-colors, reduced-motion and 320px reflow pass.
7. Stable requires `pass` evidence from VoiceOver + Safari beforehand.
8. Known limitations are documented, and automated passes are not passed off as WCAG
   certification.

## 6. Constraints

- Only modern evergreen browsers are supported (OKLCH, CSS Layers, `inert`, CSS Nesting).
- Components do not force-install Geist; consumers can replace `--kavo-font-sans`.
- Portal theme inheritance depends on a global theme scope; the limitation of subtree themes +
  Portal is documented first.
- Local macOS, CI Ubuntu; visual regression is local only.
- This wave does not push or publish.

## 7. Room left for implementers

- Specific token values can be tuned within contrast constraints.
- The organization of component CSS, test utility functions and Storybook docs layout are left to
  the implementer.
- Internal implementation can change as long as the public API, schema fields, data-* contract,
  a11y gates and acceptance commands stay unchanged.
