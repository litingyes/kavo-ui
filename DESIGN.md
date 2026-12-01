# DESIGN.md

## Direction

**Ink & Cobalt.** A precise, calm, modern SaaS language: cool near-black neutrals, one cobalt signal
color, Geist typography, crisp 8px controls and restrained elevation. The interface should feel
engineered, not decorative.

Reference feeling: Linear's density, Vercel's restraint, Radix's precision. Not: glassmorphism,
gradient blobs, oversized radii, soft pastel dashboards.

## Typography

- Recommended sans: **Geist Variable** (OFL), fallback `ui-sans-serif, system-ui`.
- Mono: **Geist Mono Variable** for code and IDs.
- UI body: 14px / 1.4; labels 13px / 500; dialog titles 18px / 600; metadata 12px.
- Headings use slight negative tracking (`-0.01em`); body uses normal tracking.
- Do not force a web font in the component package. Consumers can override `--kavo-font-sans`.

## Color

Semantic roles, not raw scales:

- `canvas`, `surface`, `surface-raised`, `surface-sunken`, `surface-overlay`
- `text-primary`, `text-secondary`, `text-muted`, `text-inverse`, `text-on-action`, `text-on-danger`
- `border-subtle`, `border-default`, `border-control`, `border-strong`
- `action-primary`, `action-primary-hover`, `action-primary-active`
- `focus-ring`, `link`, `link-hover`, `selection`
- `danger`, `danger-hover`, `danger-text`, `danger-surface`
- `success`, `success-text`, `success-surface`
- `warning`, `warning-text`, `warning-surface`
- `scrim`

Primary actions are near-black in light mode and near-white in dark mode. Cobalt is reserved for
focus, links and selection, not for large fills. Control boundaries use `border-control` to meet 3:1
non-text contrast. Text pairs are tested at AA or better.

## Space and shape

- 4px spacing scale.
- Controls: `radius.md` (8px). Cards: `radius.lg` (12px). Dialogs: `radius.xl` (16px). Pills:
  `radius.full`.
- Default control height: 36px; small 28px; large 40px.
- 1px borders. Elevation is subtle and cool, never a heavy drop shadow.

## Motion

- 120ms fast, 180ms base, 240ms slow.
- Standard easing `cubic-bezier(0.2, 0, 0, 1)`; enter `cubic-bezier(0.16, 1, 0.3, 1)`; exit
  `cubic-bezier(0.4, 0, 1, 1)`.
- `prefers-reduced-motion: reduce` removes movement and makes overlays unmount immediately.
- Motion communicates state; it is not decoration.

## Component conventions

- Compound parts for composite/overlay components (`Tabs.Root/List/Trigger/Content`,
  `Dialog.Root/Trigger/Portal/Backdrop/Content/Header/Title/Description/Footer/Close`).
- Controlled naming: `value/defaultValue/onValueChange`, `open/defaultOpen/onOpenChange`.
- State hooks: `data-state`, `data-disabled`, `data-loading`, `data-invalid`, `data-orientation`,
  `data-variant`, `data-size`.
- No `asChild`/polymorphic API in v0.1. Dialog trigger/close reuse button styling through explicit
  `variant`/`size`.
- Class prefix `kavo-`; CSS variable prefix `--kavo-`; theme attribute `data-kavo-theme`.
- CSS layers: `kavo.reset`, `kavo.tokens`, `kavo.components`, `kavo.utilities`.

## Accessibility

- Native elements first. ARIA only where native semantics do not exist.
- Every interactive element has a visible focus ring.
- Dialog: focus enters, traps, restores; background inert; scroll locked; Escape and outside press
  configurable; alertdialog for destructive confirmation.
- Tabs: one selected tab, roving tabIndex, arrow/Home/End, manual/automatic activation, RTL.
- Field: label association, description/error via `aria-describedby`, `aria-invalid`, native
  required/disabled/readOnly.
- Aim at WCAG 2.2 AA. Do not claim certification.

## Voice

Direct, specific, calm. Buttons name the action ("Delete project", not "OK"). Errors say what to fix.
Dialog titles ask a question when confirmation is needed. Avoid exclamation marks and marketing
adjectives inside product UI.

## Don'ts

- Do not hardcode colors, radii or durations in component CSS.
- Do not use placeholder text as a label.
- Do not replace a native control with a div for styling convenience.
- Do not remove focus styles without an equally visible replacement.
- Do not mark a component stable without manual assistive-technology evidence.
