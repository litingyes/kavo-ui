# Visual acceptance audit v0.1

This table records the visual delivery status of the 44 components. Visual acceptance has two layers:

- **Automated contract**: `style-contract.test.ts` + `tests/browser/style.spec.ts`, covering hooks,
  tokens, focus rings, themes and geometry.
- **Model visual review**: `pnpm visual:capture` generates light/dark screenshots; the model checks
  them item by item against the VD checklist in `delivery-standard.md`, and the conclusion is
  written into `verification.visualReview`.

Screenshot evidence is in `packages/knowledge/evidence/visual/<component>/`; each record carries
screenshot paths, and a missing image is rejected by `kavo validate`.

## 1. First model review

- Date: 2026-12-04
- Reviewer: `model:deepseek-v4.1-flash`
- Environment: storybook-static, Chromium 143, 1280×720, light/dark
- Result: 37/37 `pass`, 74 screenshots (Wave 0–6 components)
- Method: look at the contact sheet first for layout/theme/state problems, then look at the original
  images for suspicious components; check conclusions against the VD rules item by item.

Defects found and fixed during the review (the automated contract did not cover them, which shows
the screenshot review works):

| Component               | Symptom                                                                    | Fix                                                                                           | VD        |
| ----------------------- | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------- |
| Drawer                  | renders as a centered dialog instead of an edge-to-edge full-height drawer | reorder the CSS imports so drawer.css overrides dialog.css; Close became a bottom-left button | VD-5/8/12 |
| Alert Dialog            | Title/Description/Close had no styles; Delete used inline styles           | reuse the styled Dialog parts; the story now uses a destructive Button                        | VD-2/3/9  |
| Accordion / Collapsible | no expanded indicator; the trigger looks like an input box/plain text      | add a ::after chevron that rotates when open                                                  | VD-4/8    |
| Combobox                | still shows "No matches" when there are matches                            | hide Empty when `:has([data-kavo-combobox-item])`                                             | VD-4      |
| OTP Field               | the story had only an empty input with no visible label                    | wrap it in Field and add label/description                                                    | VD-9/12   |

## 1.1 Wave 7 additional review

- Date: 2026-12-04
- Reviewer: `model:deepseek-v4.1-flash`
- Environment: storybook-static, Chromium 143, 1280×720, light/dark
- Result: 7/7 `pass`, 14 screenshots (Card, Badge, Skeleton, Empty, Table, Pagination, Breadcrumb)
- Method: re-shoot only the new components (`CAPTURE_COMPONENTS=...`); old component screenshots and
  reviews stay valid.

| Component  | First-round problem                                                | Fix                                                                                                        | VD     |
| ---------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- | ------ |
| Skeleton   | placeholder bars too faint in both light/dark, almost invisible    | background changed from `surface-sunken` to `border-subtle`; recognizable in both themes                   | VD-5/8 |
| Card       | the dark primary button looked gray in the screenshot              | add `animations: 'disabled'` during capture to avoid catching the mid-transition state of the theme switch | VD-5   |
| Pagination | `aria-label="Previous page"` did not match the visible text `Prev` | visible text changed to `Previous` / `Next`; axe `label-content-name-mismatch` passes                      | VD-9   |
| Badge      | success/warning text contrast 4.36/4.33, below AA                  | added `success/warning/danger-text-strong`; badge uses the strong text token                               | VD-5   |

## 2. Component status

| Component       | Automated contract | Model review | Observations (non-blocking)                                                                        | Batch |
| --------------- | ------------------ | ------------ | -------------------------------------------------------------------------------------------------- | ----- |
| Accordion       | ✅                 | pass         | trigger 16px vs 13px body: the hierarchy gap is a bit large                                        | 3     |
| Alert Dialog    | ✅                 | pass         | the Cancel initial focus ring stands out in the screenshot (expected behavior)                     | 2     |
| Autocomplete    | ✅                 | pass         | shares styles with Combobox; rechecked together with Combobox                                      | 1     |
| Avatar          | ✅                 | pass         | None                                                                                               | 1     |
| Badge           | ✅                 | pass         | light neutral badge is close to the canvas and relies on the background difference                 | 4     |
| Breadcrumb      | ✅                 | pass         | None                                                                                               | 4     |
| Card            | ✅                 | pass         | None                                                                                               | 4     |
| Button          | ✅                 | pass         | spinner 700ms is not in a motion token (waived)                                                    | 1     |
| Checkbox        | ✅                 | pass         | None                                                                                               | 1     |
| Checkbox Group  | ✅                 | pass         | spacing inside the group is tight; consider loosening it                                           | 1     |
| Collapsible     | ✅                 | pass         | None                                                                                               | 3     |
| Combobox        | ✅                 | pass         | Trigger/Clear are currently separate buttons outside the input                                     | 1     |
| Context Menu    | ✅                 | pass         | reuses the Menu popup styles                                                                       | 2     |
| Dialog          | ✅                 | pass         | initial focus ring is visible, as expected                                                         | 2     |
| Drawer          | ✅                 | pass         | Close is fixed at the bottom left of the content; with long content the scroll area needs checking | 2     |
| Empty           | ✅                 | pass         | None                                                                                               | 4     |
| Field           | ✅                 | pass         | None                                                                                               | 1     |
| Fieldset        | ✅                 | pass         | legend aligns well with the controls                                                               | 3     |
| Form            | ✅                 | pass         | None                                                                                               | 3     |
| Input           | ✅                 | pass         | Default story is narrow (a story choice, not a defect)                                             | 1     |
| Menu            | ✅                 | pass         | popup shadow is heavy, still within token range                                                    | 2     |
| Menubar         | ✅                 | pass         | trigger is ghost style; background appears only on hover                                           | 2     |
| Meter           | ✅                 | pass         | 4px track, 12px value; matches the information layering                                            | 3     |
| Navigation Menu | ✅                 | pass         | content panel width is fixed from 16rem; needs more observation on narrow screens                  | 2     |
| Number Field    | ✅                 | pass         | ScrubArea dot sits beside the label; the discoverability design needs confirmation                 | 1     |
| OTP Field       | ✅                 | pass         | single-input design; Separator is waived                                                           | 1     |
| Pagination      | ✅                 | pass         | Previous/Next are text controls with no icons; acceptable                                          | 4     |
| Popover         | ✅                 | pass         | None                                                                                               | 2     |
| Preview Card    | ✅                 | pass         | None                                                                                               | 2     |
| Progress        | ✅                 | pass         | indeterminate loops at 1.4s (duration waived)                                                      | 3     |
| Radio Group     | ✅                 | pass         | None                                                                                               | 1     |
| Scroll Area     | ✅                 | pass         | dark scrollbar contrast could be higher                                                            | 3     |
| Select          | ✅                 | pass         | popup min width is fixed at 10rem and does not follow the trigger's actual width                   | 1     |
| Separator       | ✅                 | pass         | None                                                                                               | 3     |
| Skeleton        | ✅                 | pass         | too faint in the first round; changed to border-subtle to improve visibility in both themes        | 4     |
| Slider          | ✅                 | pass         | None                                                                                               | 3     |
| Switch          | ✅                 | pass         | None                                                                                               | 1     |
| Table           | ✅                 | pass         | the dark header is distinguished by borders; the difference is restrained                          | 4     |
| Tabs            | ✅                 | pass         | the RTL indicator position still needs one manual recheck                                          | 2     |
| Toast           | ✅                 | pass         | Action and Close are on two lines and could merge into a bottom action row                         | 1     |
| Toggle          | ✅                 | pass         | default state is ghost; a border appears only when pressed                                         | 3     |
| Toggle Group    | ✅                 | pass         | None                                                                                               | 3     |
| Toolbar         | ✅                 | pass         | dark pressed state uses selection blue, which is too heavy                                         | 3     |
| Tooltip         | ✅                 | pass         | None                                                                                               | 2     |

## 3. How to re-run

```bash
pnpm build-storybook:test
PLAYWRIGHT_STATIC=1 pnpm visual:capture
# re-shoot only the new components:
CAPTURE_COMPONENTS=card,badge,skeleton,empty,table,pagination,breadcrumb \
  PLAYWRIGHT_STATIC=1 pnpm visual:capture
```

Then look at each `packages/knowledge/evidence/visual/<component>/{light,dark}.png` in turn and
update `packages/knowledge/evidence/<component>.visual.json` and the manifest's
`verification.visualReview`. If screenshots are updated but the record is not, the review is
considered invalid.

## 4. Principles

1. The automated contract covers "rules" and the screenshot review covers "how it looks"; neither can
   approve on its own.
2. A VD violation is recorded as `fail` and the component stays beta; it only becomes `pass` after
   the fix, a fresh capture and a fresh review.
3. Minor non-blocking issues go into the observations rather than being silently ignored; batch 4
   records only observations for new components; old component observations keep their original
   batch.
4. Humans handle only disputes and subjective calls; routine visual acceptance is done by the model,
   leaving screenshots and records behind.
