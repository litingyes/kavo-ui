# Component delivery standard and quality acceptance v0.1

This standard answers two questions: **How finished does a component have to be before it counts as
delivered?** **On what basis do we say its styling is correct?**

The standard ids (VD/SD) are referenced directly by tests, the manifest and review records. Do not
rewrite the meaning when citing an id; if you need to adjust one, change this file first.

## 1. Levels and thresholds

| Level        | Requirements                                                                                         | Evidence                                                            |
| ------------ | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Experimental | schema valid; source/guide/story present; story renders with no console errors                       | `kavo validate`, the console sweep in `tests/browser/style.spec.ts` |
| Beta         | Experimental + the automated visual contract is all green (VD-1–VD-10) + `verification.visual: true` | `pnpm test`, `pnpm test:browser`, `kavo validate`                   |
| Stable       | Beta + model visual review `pass` (`verification.visualReview`) + manual VoiceOver `pass`            | `packages/knowledge/evidence/`                                      |

All 44 components are currently beta; 5 patterns are experimental; no component is marked stable.

## 2. Visual delivery standard (VD)

| Id    | Rule                                                                                                                                                                | Automation                                                                | Review                                        |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | --------------------------------------------- |
| VD-1  | every anatomy part (including optional parts) is demonstrated in at least one story                                                                                 | `kavo validate` → `story.part-missing`                                    | check whether a part is merely "put in place" |
| VD-2  | CSS hooks may only select `data-kavo-*` emitted by a contract or `kavo-*` classes emitted by the styled layer; do not assume classes that do not exist              | `style-contract.test.ts` → class/attribute consistency in both directions | review the CSS diff                           |
| VD-3  | colors, radii, shadows, durations and control heights use tokens only; exceptions must go into a waiver                                                             | `style-contract.test.ts` → raw colors/durations/shape/geometry            | review the waiver reasons                     |
| VD-4  | every visual and interaction state in the manifest `states` has at least one story or story arg combination                                                         | review checklist                                                          | yes                                           |
| VD-5  | light/dark structure matches; overlay backgrounds follow the theme; no washed-out native controls in dark mode                                                      | `tests/browser/style.spec.ts` → theme surfaces + native control hiding    | screenshots light/dark                        |
| VD-6  | every interactive part has a visible keyboard focus: ≥2px ring, with offset, visible in both themes                                                                 | `tests/browser/style.spec.ts` → focus ring                                | keyboard review (manual)                      |
| VD-7  | custom-drawn controls must visually hide the native control (`opacity:0` + absolute positioning) but keep it in the accessibility tree                              | `tests/browser/style.spec.ts` → native inputs                             | screen reader spot check (manual)             |
| VD-8  | geometry: control heights 28/36/40, radii 8/12/16; nested radius = outer radius - padding                                                                           | style contract + computed-style checks                                    | screenshots                                   |
| VD-9  | typography: label 13px/500, body 14px/1.4, metadata 12px, dialog title 18px/600                                                                                     | computed-style checks                                                     | screenshots                                   |
| VD-10 | 4px spacing; no magic numbers; no regressions in `prefers-reduced-motion`, `forced-colors` or 320px reflow                                                          | style contract + existing adapt tests                                     | 320px / zoom review (manual)                  |
| VD-11 | deterministic story fixture: no network dependency, no 1×1 placeholder images, no broken images (except deliberate fallback verification, which must be registered) | console sweep + `consoleErrorAllowlist`                                   | review                                        |
| VD-12 | every story has an accessible name and the correct `layout`; overlay is not clipped by the centered layout                                                          | axe / ARIA snapshot                                                       | screenshots                                   |

## 3. Story delivery rules (SD)

- **SD-1**: one story expresses one state; naming aligns with the manifest `states`.
- **SD-2**: every public part of a composite component appears at least once (the readable version of
  VD-1).
- **SD-3**: fixtures live in the component directory (e.g. `avatar.fixture.ts`), are reusable and need
  no network.
- **SD-4**: overlay components must have an open-state story with `defaultOpen`.
- **SD-5**: using `style={{}}` to override a component's visuals so it "looks right" is forbidden; it
  is allowed only on layout containers.
- **SD-6**: an unstyled hook in a story is a defect; do not cover it with decorative copy.

## 4. Automated acceptance layers

### 4.1 Static style contract

`packages/react/src/styles/style-contract.test.ts` (`pnpm test`):

| Check | Content                                                                                                 |
| ----- | ------------------------------------------------------------------------------------------------------- |
| A1    | every `.kavo-*` in CSS must be emitted by source; every class emitted by source must be selected by CSS |
| A2    | every `[data-kavo-*]` in CSS must come from a contract                                                  |
| A3    | every `var(--kavo-*)` used in CSS must come from a token source or a component runtime variable         |
| A4    | raw colors are forbidden; A5 forbids raw durations; A6 shape/type must come from tokens                 |
| A7    | control geometry must use `--kavo-control-height-*`                                                     |
| A8    | `index.css` must import each style file exactly once                                                    |

Waivers are written in `packages/react/src/styles/style-waivers.ts`; each must have a reason.

### 4.2 Browser visual contract

`tests/browser/style.spec.ts` (`pnpm test:browser`, Chromium/Firefox/WebKit/mobile-webkit):

- 44 components × light/dark: root part visible plus component-specific geometry/typography token
  assertions.
- Native checkbox/radio/switch inputs must be `opacity:0` and `position:absolute`.
- Keyboard focus rings: button/checkbox/radio/switch/input/select/tabs.
- Overlay surfaces: the light and dark backgrounds must differ and be non-transparent.
- Every component manifest must have an entry in the contract table; stories referenced by the
  contract must exist.
- A console error sweep of all stories (Chromium, registered fixture errors allowed).

Expected token values are resolved on the same page through probe elements, not hard-coded `oklch`
strings.

### 4.3 Pixel baselines (local)

```bash
VISUAL=1 pnpm test:browser -- tests/browser/visual.spec.ts
```

- Chromium only; 44 components × light/dark.
- Baselines are written to `tests/browser/__screenshots__/`, which is gitignored.
- What enters CI is the computed-style contract, not pixel snapshots; cross-platform rendering
  differences do not block merges.

## 5. Model visual review (screenshots)

Visual review is done by a model from Storybook screenshots; humans step in only when a conclusion
is disputed or a subjective judgment is needed.
Review is not "taking a look": each screenshot is judged item by item against the VD checklist, and
the conclusion is written back to the manifest.

### 5.1 Generating screenshots

```bash
pnpm build-storybook:test
PLAYWRIGHT_STATIC=1 pnpm visual:capture
```

- 44 components × light/dark, 1280×720, Chromium; stories come from `tests/browser/style-contract.ts`.
- Output goes to `packages/knowledge/evidence/visual/<component>/<theme>.png`; screenshots are
  committed together with the record.
- To re-shoot only new components use `CAPTURE_COMPONENTS=card,table`, so that old screenshots are not
  overwritten and existing reviews do not become invalid.
- `capture.spec.ts` runs only with `CAPTURE=1`; a normal `pnpm test:browser` skips it.

### 5.2 Review checklist

1. **Structure**: every part that should be there is there; no native controls showing through, no
   duplicated cards, no broken borders.
2. **Alignment**: trigger and popup, label and control, button group and container edges line up.
3. **Spacing**: 4px grid; popup padding matches list row height; nothing touches the edge.
4. **Typography**: label 13px/500, body 14px, metadata 12px, dialog title 18px/600; numbers are
   tabular.
5. **Theme**: light/dark structure matches; overlays, selected and disabled states are clear in both
   themes.
6. **State**: default/open/selected/disabled/error; no state mismatches such as "an empty state while
   options exist".
7. **Geometry**: control heights 28/36/40; radii 8/12/16; overlay shadows restrained.
8. **Discoverability**: accordion/collapsible has an expanded indicator; a pressed toggle is
   recognizable.
9. **Responsive**: no overflow at 320px; overlay is not clipped.
10. **Accessibility visuals**: focus ring visible; native controls are not showing through.

Violating any item is recorded as `fail`, with "component + symptom + expectation" written in
`issues`; items worth improving that are not VD violations go into `notes` and do not block.

### 5.3 Record

Write to `packages/knowledge/evidence/<id>.visual.json` and mirror it into the manifest's
`verification.visualReview`:

```json
{
  "date": "2026-12-04",
  "environment": "storybook-static, Chromium 143, 1280x720",
  "reviewer": "model:deepseek-v4.1-flash",
  "result": "pass",
  "themes": ["light", "dark"],
  "screenshots": [
    "packages/knowledge/evidence/visual/checkbox/light.png",
    "packages/knowledge/evidence/visual/checkbox/dark.png"
  ],
  "notes": "Structure, spacing, typography, theme and disabled states all match the VD rules; no blocking items.",
  "issues": []
}
```

Rules:

- A `reviewer` starting with `model:` means a model review; a manual review writes `human:`.
- `pass` means there is no VD violation; `fail` must list every item in `issues`, and the component
  stays beta.
- The `screenshots` paths must exist; `kavo validate` checks them.
- After screenshots are regenerated the old record must be reviewed again; "the record is still
  there, the images have changed" is not allowed.

## 6. Waivers and exceptions

There are only three entry points, and all of them must state a reason:

| Entry point    | Location                                                    | Purpose                                                                  |
| -------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------ |
| style waiver   | `packages/react/src/styles/style-waivers.ts`                | legitimate alias hooks, non-design literals                              |
| part waiver    | manifest `verification.partWaivers`                         | parts that render automatically or have no separate design landing point |
| console waiver | `tests/browser/style-contract.ts` → `consoleErrorAllowlist` | fixtures that deliberately fail to load                                  |

New waivers will be challenged in review; fix what can be fixed, do not use waivers to turn a gate
green.

## 7. Self-check before commit

```bash
pnpm typecheck
pnpm check
pnpm test
pnpm build-storybook:test && pnpm test:browser
pnpm kavo validate --trace
pnpm kavo parity
```

Visual changes additionally run:

```bash
pnpm build-storybook:test
PLAYWRIGHT_STATIC=1 pnpm visual:capture
VISUAL=1 pnpm test:browser -- tests/browser/visual.spec.ts
```

## 8. What this does not cover

- Pixel-perfect design reproduction (there is no Figma source of truth).
- Animation intermediate states, scroll inertia, real mobile gestures.
- Screen reader pronunciation and reading order (covered by manual VoiceOver).
- Real device gestures and touch inertia; the model only sees static screenshots.
- Third-party host style contamination (outside the Storybook preview).
