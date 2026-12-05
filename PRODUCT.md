# PRODUCT.md

## What Kavo is

Kavo is an **Agent-native design system**: carefully crafted React components with production-grade
interaction and accessibility, plus structured component knowledge that agents can retrieve, compose
and validate.

Positioning:

> Beautifully crafted components. Structured design knowledge. Reliable AI-generated interfaces.

## Who it is for

- **Application developers** building modern SaaS interfaces who want components that feel designed,
  not generated.
- **AI coding agents** that need a stable component API, explicit composition rules, state matrices
  and validation instead of reimplementing UI primitives.
- **Design-system maintainers** who want one source of truth for runtime behavior, docs and agent
  context.

## Surfaces

1. **Runtime** — `@kavo-ui/core` (framework-neutral DOM kernel), `@kavo-ui/primitives` (framework-neutral
   accessibility contracts), and `@kavo-ui/react` (React bindings plus the Ink & Cobalt visual system).
2. **Knowledge** — `@kavo-ui/knowledge`: manifests, guides, generated API data, patterns, evidence,
   and the Base UI parity ledger (`parity/base-ui.json`).
3. **Agent interface** — `@kavo-ui/cli`, `skills/kavo-ui/SKILL.md`, `AGENTS.md`; MCP and a registry are
   future consumers.
4. **Quality** — Storybook, Vitest, Playwright, axe, ARIA snapshots and manual assistive-technology
   review.

## Goals

- Components that are genuinely usable in production, not demos.
- A stable public API owned by Kavo, with internal interaction code that can evolve.
- Knowledge that is generated and validated, not a second copy of the docs.
- An agent workflow that defaults to reuse and ends with verification.
- A quality bar that does not confuse "axe passed" with "accessible".
- Coverage of Base UI's component scenarios in gated waves, without adopting Base UI's public API.

## Non-goals for the parity program

- API cloning. Kavo covers Base UI's scenarios but keeps compound parts, native-first controls and
  `data-*` contracts; there is no `asChild`, `render` prop or polymorphic API.
- A runtime dependency on Base UI, Floating UI or React Aria. They are reference implementations.
- A neutral, theme-everything component catalog. Kavo has a strong visual point of view.
- Breadth without evidence. Every component lands with a manifest, contract, tests, stories and
  browser coverage; "the component exists" is not coverage.
- MCP, registry publishing, npm publishing and a separate docs site during the parity waves.

Multi-framework support is **not** a v0.1 deliverable, but the architecture is now prepared for it: the
accessibility contract lives in a framework-neutral layer, so a Vue binding does not require rewriting
behavior. There is no Vue package and no committed Vue consumer yet — see
[`docs/architecture/framework-strategy.zh.md`](docs/architecture/framework-strategy.zh.md).

## Principles

1. **Native first.** A native element with the right semantics beats a `div` with ARIA.
2. **Own the contract.** Public API, visual language, behavior contract and tests are Kavo's.
3. **Knowledge is a product surface.** The manifest is not an appendix; it is how agents use the
   system.
4. **Evidence over claims.** Stable requires automated and manual evidence.
5. **Restraint.** A small set of excellent components is more valuable than a large incomplete set.

## Status

v0.1 is complete: 37 Base UI parity components plus seven Kavo-specific app surfaces (44 components
total), and five patterns (Confirmation, Data Table, Select in Field, Dialog Form and Table
Selection). All 44 components are beta; all five patterns are experimental. No component is stable —
stable needs a recorded VoiceOver/Safari review. Not published to npm.

Wave 8 adds the first consumer proof: a standalone app (`examples/console`) that installs the packed
tarballs, builds, server-renders, runs React 18 and passes browser accessibility checks, plus an
8-run agent pilot whose blind review favours the knowledge condition (4.25 vs 3.75) but surfaces
real composition defects to fix before publishing. See
[`docs/benchmarks/2026-12-04-consumer-first.zh.md`](docs/benchmarks/2026-12-04-consumer-first.zh.md).

Wave 9C makes knowledge consumable on its own: guides and example source are embedded in
`knowledge.json`, `kavo inspect` renders the guide/recipe and examples, and the three composition
recipes (Select in Field, Dialog Form, Table Selection) ship with stories and browser evidence.
