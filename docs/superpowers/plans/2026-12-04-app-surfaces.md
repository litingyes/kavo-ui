# Wave 7 — App Surfaces and evidence close-out

- Date: 2026-12-04
- Status: Completed
- Prerequisite: the Base UI Parity Program (Wave 0–6) is complete, 37 components covered
- Acceptance: `pnpm kavo validate --trace`, `pnpm kavo parity --strict`, unit/browser/axe/visual gates

## Goals

Parity solved the interaction primitives, but real pages still lacked a presentation and structure
layer. Wave 7 adds Card, Badge, Skeleton, Empty, Table, Pagination and Breadcrumb, and uses the Data
Table pattern to prove they can compose into the foundation of a CRUD list.

It also fixes one evidence inconsistency: 9 experimental components already had axe cases, but
their manifests were marked `verification.a11y.axe: false`; the confirmation pattern's must
behaviors had no testId.

## Scope

### 7A Evidence close-out

- 9 formerly experimental components (autocomplete, combobox, context-menu, drawer, menu,
  menubar, navigation-menu, select, toast) gain dark axe cases, their axe metadata is corrected, and
  they are promoted to beta after passing the beta gate.
- The confirmation pattern's example and story are aligned; its four must behaviors are mapped to
  `tests/browser/dialog.spec.ts` and gain description assertions.
- Checkbox adds `checkbox.accessible-name`: `aria-label` / `aria-labelledby` / `aria-describedby`
  are forwarded to the native input for scenarios with no visible label, such as table selection.

### 7B Presentation foundations

- Card: Root/Header/Media/Title/Description/Content/Footer; outline/elevated/ghost; four padding
  sizes.
- Badge: neutral/info/success/warning/danger; sm/md; optional decorative dot.
- Skeleton: text/circle/rect; always aria-hidden; reduced-motion stops the pulse.
- Empty: Root/Media/Title/Description/Actions; optional `announce` → `role="status"`.

### 7C Data and navigation

- Table: Viewport (named, focusable scroll region)/Root/Caption/Header/Body/Footer/Row/Head/Cell;
  controlled sorting with `aria-sort` + native button; density/striped/stickyHeader/selected.
- Pagination: nav/list/item/link/ellipsis; current renders an `aria-current` span; href → anchor;
  disabled → disabled button.
- Breadcrumb: nav/ol/li/link/page/separator; the current page gets `aria-current="page"`;
  separators are aria-hidden.

### 7D Data Table pattern

- Composes Table + Pagination + Field/Input + Checkbox + Empty.
- Fixed rules: filtering resets to page 1; page numbers are clamped; select-all applies only to the
  current page; empty results use Empty + clear filters; status output is announced outside the
  table; focus stays in the input while filtering.

## Key decisions

- Do not copy components outside Base UI into the parity ledger; register id, name and reason in
  `extensions`.
- Table sorting/pagination stay controlled and presentational; data reordering is the consumer's or
  the Data Table pattern's job.
- The current page uses a non-focusable span; `disabled` wins over `href` and renders a disabled
  button.
- Empty's `announce` is off by default and only turned on for in-page changes such as filtering.
- Skeleton backgrounds use `border-subtle` so they stay distinguishable in light/dark.
- Badge status text uses the new `*-text-strong` semantic tokens to meet AA contrast for 12px text.
- Do not touch the old components' CSS; visual capture supports `CAPTURE_COMPONENTS`, so only the
  new components are recaptured and the old reviews stay valid.

## Build note

After `@kavo-ui/primitives` grew from 34 to 41 subpaths, the `tsup` DTS worker hit
`ERR_WORKER_OUT_OF_MEMORY` on Node 26. Wave 7 changes the primitives declaration build to
`tsup && tsc -p tsconfig.dts.json`: tsup emits ESM only, and tsc emits declarations with
`rootDir: src` / `outDir: dist`; `paths: {}` makes `@kavo-ui/core` resolve from the built dist,
keeping core source out of rootDir. `pnpm build` passes.

## Evidence

- Components: 44; patterns: 2; all components are beta and the patterns are experimental.
- 7 new `<id>.visual.json` files and 14 light/dark screenshots.
- 7 new component specs in `tests/browser/*.spec.ts` + `data-table.spec.ts`.
- New axe light/dark cases, Table/Pagination/Breadcrumb ARIA snapshots and 320px/forced-colors
  checks.
- Fixed the mid-animation capture state: `page.screenshot({ animations: 'disabled' })`.

## Follow-ups

- Settings Form, CRUD / User Management, Onboarding.
- Command palette, DatePicker/Calendar.
- Parity exclusions: multi-select/chips, async, menu hover, drawer swipe/snap, toast
  priority/limit.
- The visual observations on old components need a separate polish wave and a recapture.
