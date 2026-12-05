---
name: kavo-ui
description: Build production UI with Kavo, an agent-native design system. Use when creating or modifying UI in a project that depends on @kavo-ui/react, or when the user asks for Kavo components, tokens, patterns, or validation.
---

# Kavo UI

Kavo is an agent-native design system. Components are crafted and maintained; pages are composed
from them. Do not reimplement a component that Kavo already provides.

## Setup

Your project depends on `@kavo-ui/react` and `@kavo-ui/tokens` (React 18.2+ or 19). The optional
`@kavo-ui/cli` ships the `kavo` command used below. Import the styles once in the app entry:

```ts
import '@kavo-ui/tokens/css';
import '@kavo-ui/react/styles.css';
```

## Workflow

1. **Inspect the project.** Confirm it uses Kavo (`@kavo-ui/react`, `@kavo-ui/tokens`) and which components
   are available. If not, do not add Kavo silently.
2. **Search before building.** Use the CLI to find a component or pattern:
   ```bash
   pnpm exec kavo search "confirmation dialog"
   ```
3. **Read the focused knowledge.** Inspect only what the task needs:
   ```bash
   pnpm exec kavo inspect dialog --section intent,behavior,accessibility,api
   ```
   Guides and examples are embedded in the installed knowledge bundle. Read the recipe and runnable
   example when the task is a composition:
   ```bash
   pnpm exec kavo inspect dialog --section guide,examples
   pnpm exec kavo inspect select-field
   ```
4. **Compose existing parts.** Prefer `@kavo-ui/react` components and documented compositions. Use
   `@kavo-ui/react/unstyled` when you need unstyled behavior. Do not import `@kavo-ui/primitives`:
   it holds framework-neutral contracts, not components.
5. **Use tokens.** No raw colors, radii, shadows or durations when a token exists. Theme through
   `data-kavo-theme` and semantic tokens.
6. **Validate.** In a consuming project, run the project's typecheck, tests and browser checks.
   `kavo validate` and `kavo parity --strict` validate the Kavo repository itself; they report a
   clear "not a consuming project" error outside it:
   ```bash
   # Kavo repository only:
   pnpm kavo validate --trace
   pnpm kavo parity --strict
   ```
7. **Check accessibility behavior.** Do not delete focus styles, do not put `role="button"` on a
   `div`, and make sure Dialog has a Title or `aria-label`.

## Rules

- **Never reimplement** a component or behavior that Kavo already provides. Check `pnpm exec kavo list` and the component index below.
- **Native first.** Use a native button/input; ARIA is for composite and overlay widgets.
- **Dialog.** Render `Dialog.Title` or pass `aria-label`. Put `Dialog.Content` inside
  `Dialog.Portal`. Use `role="alertdialog"`, `closeOnOutsidePress={false}` and `initialFocusRef` for
  destructive confirmations.
- **Tabs.** Give `Tabs.List` an `aria-label`. Use tabs for related panels, not page navigation.
- **Field.** Always render a label. Do not use placeholder text as a label. Keep `Field.Error`
  content specific about how to fix the value.
- **Button.** Keep the accessible name stable while loading. Icon-only buttons need `aria-label`.
- **State hooks.** Style with `data-variant`, `data-size`, `data-state`, `data-disabled`,
  `data-loading`, `data-invalid`, `data-orientation`.
- **Do not add `asChild`/polymorphic APIs** in v0.1; compose with explicit parts.
- **Do not mark a component stable** without manual evidence.

## Component index

The catalog covers Base UI parity plus Kavo-owned app surfaces. `pnpm kavo list` and
`packages/knowledge/dist/knowledge.json` are authoritative; do not assume this table is complete.

| id                          | Use for                                       |
| --------------------------- | --------------------------------------------- |
| `button`                    | actions, submit, dialog footer                |
| `card`                      | page sections, summaries, settings blocks     |
| `badge`                     | status labels, counts, categories             |
| `skeleton`                  | loading placeholders that preserve layout     |
| `empty`                     | no-results and first-run empty states         |
| `table`                     | semantic rows/columns, sortable headers       |
| `pagination`                | page navigation for long result sets          |
| `breadcrumb`                | hierarchy and current location                |
| `checkbox`                  | independent choices, parent/child selection   |
| `checkbox-group`            | array values, select-all parent               |
| `switch`                    | immediate on/off settings                     |
| `radio-group`               | exactly one option from a short list          |
| `toggle` / `toggle-group`   | pressed formatting/filter actions             |
| `fieldset`                  | native group + legend, disabled section       |
| `form`                      | field registration, validation, server errors |
| `field`                     | label + description + error + control wiring  |
| `input`                     | single-line text/email/password/search        |
| `select`                    | one option from a known set                   |
| `menu`                      | command menus, row actions, checkbox/radio    |
| `context-menu`              | right-click / Shift+F10 actions               |
| `menubar`                   | application menu bar                          |
| `combobox`                  | filtered single-select with a text input      |
| `autocomplete`              | type-ahead suggestions                        |
| `navigation-menu`           | site navigation with hover/click panels       |
| `toast`                     | transient status feedback                     |
| `drawer`                    | modal edge panel / bottom sheet               |
| `tabs`                      | related panels, settings sections             |
| `dialog`                    | focused forms, confirmations, modal content   |
| `alert-dialog`              | destructive confirmation, blocking decision   |
| `confirmation` (pattern)    | destructive/irreversible confirmation         |
| `data-table` (pattern)      | filtered, sorted, paged table with selection  |
| `select-field` (pattern)    | labelled, validated select in a form          |
| `dialog-form` (pattern)     | modal form with validation and focus return   |
| `table-selection` (pattern) | row selection, batch action, confirmation     |

## Base UI parity

Kavo covers Base UI's in-scope component scenarios (37 components + 4 utilities) without adopting
Base UI's public API. Components outside that snapshot (Card, Badge, Skeleton, Empty, Table,
Pagination, Breadcrumb) are listed under `extensions` in the ledger and do not count toward Base UI
coverage. Check the ledger before claiming a scenario is unavailable:

```bash
pnpm kavo parity --missing
pnpm kavo parity --wave 5
```

- `covered` means the Kavo component, tests and stories exist and all **in-scope** parts/scenarios
  are covered. Read `excludedParts` / `excludedScenarios` before promising a feature: top-level
  menu hover, multi-select/chips, async search, toast priority/limit and drawer swipe/snap are
  deliberately out of v0.1 scope.
- `partial` lists concrete gaps; do not reimplement around them silently.
- `excluded` has a reason; do not add `render`/`asChild` to work around it.

## Anti-patterns

- A raw `<button>` where `<Button>` exists.
- A `div` with `role="button"` and a click handler.
- Hardcoded hex colors or px radii instead of tokens.
- Placeholder-only labels.
- Dialog without an accessible name.
- Positive `tabIndex` values.
- `aria-hidden` on a focusable element.
- Removing focus outlines without an equally visible replacement.
- Using tabs for page navigation.
- Assuming axe passing means the component is accessible.

## Status

All 44 components are **beta**; the five patterns are **experimental**. Stable requires automated
checks plus a recorded VoiceOver/Safari review. If the project pins an older Kavo version, inspect the generated
`knowledge.json` rather than relying on this file.

`@kavo-ui/*` is not published to npm yet; install from the repository's packed tarballs (see
`examples/console/README.md`). Project-level `kavo validate` is not shipped yet — use typecheck, tests
and browser checks instead.
