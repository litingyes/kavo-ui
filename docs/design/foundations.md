# Ink & Cobalt design foundations

## 1. Design position

Kavo is not a neutral set of components but a UI system with a clear aesthetic position:

- **Precise**: thin borders, 8px controls, restrained shadows.
- **Calm**: cool neutrals, with primary actions near-black/near-white.
- **One signal color**: cobalt is used only for focus, link and selection.
- **Readable**: 14px UI body copy, clear hierarchy and whitespace.
- **Complete states**: hover / focus-visible / active / disabled / loading / invalid are all
  designed.

Reference feeling: Linear's density, Vercel's restraint, Radix's precision. Avoid glassmorphism,
gradient blobs, oversized radii and decorative illustration.

## 2. Color

Color has three layers:

1. **Primitive**: neutral 0–975, cobalt 50–950, red/green/amber.
2. **Semantic**: canvas, surface, text, border, action, focus, link, status, scrim.
3. **Component**: button sizes, input heights, dialog widths, etc.

Components may only use semantic tokens and never reference primitive color scales directly.

### Key contrast

| Pair                             | Target  |
| -------------------------------- | ------- |
| text-primary on canvas           | ≥ 7:1   |
| text-secondary on surface        | ≥ 4.5:1 |
| text-muted on surface            | ≥ 4.5:1 |
| text-on-action on action-primary | ≥ 4.5:1 |
| text-on-danger on danger         | ≥ 4.5:1 |
| border-control on surface        | ≥ 3:1   |
| focus-ring on canvas             | ≥ 3:1   |
| danger-text on surface           | ≥ 4.5:1 |

`packages/tokens/test/contrast.test.ts` blocks values that do not meet the target.

### Theme

- Light by default.
- `data-kavo-theme="dark"` switches to dark.
- `data-kavo-theme="light"` switches back explicitly.
- The Portal sits at the end of body; theme variables live in the global scope to guarantee
  inheritance.
- A subtree theme combined with a Portal is not supported yet; `portalContainer` will solve it
  later.

### Token references

- Semantic and component tokens reference primitives with DTCG aliases (`{color.neutral.50}`); the
  three layers stay one source instead of copied literals.
- The build emits a pure alias as `var(--kavo-*)`, so overriding a primitive propagates to every
  token that references it. `dist/tokens.json` keeps the resolved `value` and adds `reference` /
  `darkReference` metadata for tooling.
- `light.css` and `dark.css` are theme overrides: load `tokens.css` first. Semantic tokens and
  aliased component tokens are re-declared per theme; literal component tokens stay
  theme-independent.

## 3. Typography

- Geist Variable is recommended; the default token font stack includes Geist and falls back to
  system-ui when missing.
- The component package does not force font installation; Storybook bundles Geist.
- UI body 14px / 1.4; label 13px / 500; dialog title 18px / 600; metadata 12px.
- Headings use `-0.01em` tracking; body copy uses normal.

## 4. Space and shape

- 4px base: `space.1` = 4px, `space.4` = 16px, `space.6` = 24px.
- Controls use an 8px radius; cards 12px; dialogs 16px; pills 9999px.
- Control heights: sm 28 / md 36 / lg 40.
- 1px borders; shadows only lift elevation, with no heavy drop shadows.

## 5. Motion

| Token                    | Value                         |
| ------------------------ | ----------------------------- |
| `motion.duration.fast`   | 120ms                         |
| `motion.duration.base`   | 180ms                         |
| `motion.duration.slow`   | 240ms                         |
| `motion.easing.standard` | cubic-bezier(0.2, 0, 0, 1)    |
| `motion.easing.enter`    | cubic-bezier(0.16, 1, 0.3, 1) |
| `motion.easing.exit`     | cubic-bezier(0.4, 0, 1, 1)    |

- `prefers-reduced-motion: reduce` removes movement animation; the Dialog unmounts immediately.
- Motion only expresses state and never loops for decoration.

## 6. CSS organization

```css
@layer kavo.reset, kavo.tokens, kavo.components, kavo.utilities;
```

- Tokens are emitted into `@layer kavo.tokens`.
- Component styles are emitted into `@layer kavo.components`.
- Consumer unlayered CSS wins over layered CSS.
- Component CSS uses logical properties (`padding-inline`, `inset-inline`) to support RTL.
- Use native CSS Nesting; do not introduce SCSS.
- Tailwind only emits an optional `@theme inline` adapter layer and is not a component dependency.
  The adapter is generated from `$extensions.kavo.tailwind` on the tokens; do not keep a second
  name map in code.

## 7. State contract

| Data attribute     | Meaning                           |
| ------------------ | --------------------------------- |
| `data-state`       | open / closed / active / inactive |
| `data-disabled`    | disabled                          |
| `data-loading`     | loading                           |
| `data-invalid`     | validation failed                 |
| `data-readonly`    | read-only                         |
| `data-orientation` | horizontal / vertical             |
| `data-variant`     | visual variant                    |
| `data-size`        | size                              |

An agent can tell which stable style hooks exist without reading component source.

## 8. Accessible design

- Native first: button / input / label.
- Every interactive element has a visible focus ring (2px + offset).
- Dialog: focus entry, trap and restore; background inert; scroll lock; Escape/outside configurable.
- Tabs: roving tabIndex, arrow keys, Home/End, manual/automatic, RTL.
- Field: label association, description/error association, `aria-invalid`, native
  required/disabled/readOnly.
- Error text does not rely on color alone; required does not rely on an asterisk alone.
- Target size ≥ 24×24 (actual controls are 28+).
