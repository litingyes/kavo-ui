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
2. **Knowledge** — `@kavo-ui/knowledge`: manifests, guides, generated API data, patterns and evidence.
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

## Non-goals for the v0.1 pilot

- Breadth. The pilot covers Button, Field, Input, Tabs and Dialog; Select, Combobox, DataTable,
  DatePicker and the rest are roadmap.
- A neutral, theme-everything component catalog. Kavo has a strong visual point of view.
- MCP, registry publishing, npm publishing and a separate docs site in this release.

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

v0.1 pilot, beta. No component is stable. Not published to npm.
