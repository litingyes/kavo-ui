# Component standards catalog v0.1

This catalog pins down the standard source, key requirements and verification method for each
component. `source` distinguishes standard requirements from Kavo product choices; `level`
distinguishes must/should/may.

## Button

| Item         | Content                                                        |
| ------------ | -------------------------------------------------------------- |
| Standard     | HTML button, WCAG 2.2 AA                                       |
| Semantics    | native `<button>`, default `type="button"`                     |
| Name         | content or `aria-label`                                        |
| Keyboard     | native activation with Enter / Space                           |
| State        | disabled is not focusable; loading adds `aria-busy` + disabled |
| Verification | role/name, keyboard, disabled, loading, ref, submit type       |

## Field

| Item         | Content                                                                                     |
| ------------ | ------------------------------------------------------------------------------------------- |
| Standard     | HTML forms, WCAG 2.2 AA                                                                     |
| Semantics    | `<label for>`, description/error id                                                         |
| Association  | `aria-describedby` combines description + error                                             |
| State        | invalid → `aria-invalid`; required → native required; disabled/readOnly → native attributes |
| Announcement | error `role="alert"`                                                                        |
| Verification | label association, describedby, invalid, required, disabled, readOnly, controlId            |

## Input

| Item         | Content                                                                |
| ------------ | ---------------------------------------------------------------------- |
| Standard     | HTML input, WCAG 2.2 AA                                                |
| Semantics    | native `<input>`                                                       |
| Association  | consumes the Field context's id, invalid, disabled, required, readOnly |
| State        | `data-size`, `data-invalid`, `data-disabled`, `data-readonly`          |
| Verification | standalone aria-label, Field association, controlled, size, invalid    |

## Tabs

| Item         | Content                                                                       |
| ------------ | ----------------------------------------------------------------------------- |
| Standard     | WAI-ARIA 1.2, APG Tabs, WCAG 2.2 AA                                           |
| Semantics    | tablist / tab / tabpanel; `aria-selected`, `aria-controls`, `aria-labelledby` |
| Focus        | roving tabIndex; arrow keys/Home/End; disabled skipped                        |
| Mode         | automatic selects on focus; manual needs Enter/Space                          |
| Orientation  | horizontal/vertical; RTL reverses horizontally                                |
| Verification | roles, selection, keyboard, manual, orientation, RTL, controlled, first-tab   |

## Dialog

| Item         | Content                                                                                                        |
| ------------ | -------------------------------------------------------------------------------------------------------------- |
| Standard     | WAI-ARIA 1.2, APG Dialog (Modal), WCAG 2.2 AA                                                                  |
| Semantics    | `role="dialog"` / `alertdialog`; `aria-modal`; Title/aria-label; Description optional                          |
| Focus        | enters on open; Tab cycles; restores on close                                                                  |
| Close        | Escape/outside press configurable; only the top layer responds                                                 |
| Background   | background inert; scroll lock reference counting                                                               |
| Nesting      | closes only the top layer; the parent Dialog stays open                                                        |
| Verification | open, accessible name, focus enter/trap/restore, Escape, outside, scroll lock, nested, controlled, alertdialog |

## Confirmation Pattern

| Item        | Content                                                                      |
| ----------- | ---------------------------------------------------------------------------- |
| Standard    | APG Alert Dialog, WCAG 3.3.4                                                 |
| Semantics   | `role="alertdialog"`                                                         |
| Focus       | initial focus is on Cancel                                                   |
| Close       | outside press disabled; Escape and Cancel available                          |
| Content     | Title names the object and the action; Description explains the consequences |
| Constraints | Cancel is always available; the destructive button is not the default focus  |

## Behavior id reference

| Component | must behaviors                                                                                                             |
| --------- | -------------------------------------------------------------------------------------------------------------------------- |
| Button    | native-element, accessible-name, keyboard-activation, disabled, loading-state                                              |
| Field     | label-association, description-error-association, invalid-state, required-state, disabled-readonly                         |
| Input     | native-element, label-association, description-error-association, invalid-state, required-state, disabled-readonly         |
| Tabs      | roles, selection, keyboard-navigation, manual-activation                                                                   |
| Dialog    | open, accessible-name, focus-enters, focus-trap, focus-restore, escape-to-close, outside-press, scroll-lock, nested-layers |

`kavo validate --trace` proves these ids appear in the test files.

## Visual acceptance

The full list of visual requirements is VD-1–VD-12 in `delivery-standard.md`; automated evidence
is in `packages/react/src/styles/style-contract.test.ts` and `tests/browser/style.spec.ts`.

| Component | Visual points                                                       | Evidence                    |
| --------- | ------------------------------------------------------------------- | --------------------------- |
| Button    | height 28/36/40, radius 8, near-black primary fill, focus ring ≥2px | computed style + focus ring |
| Field     | label 13px/500, description 13px, error uses the danger color       | computed style              |
| Input     | height 36, font size 14, invalid border danger                      | computed style + axe        |
| Tabs      | 2px indicator, clear selected state, correct RTL direction          | focus ring + adapt          |
| Dialog    | radius 16, surface-overlay surface, scrim, shadow                   | theme surface               |

Component-level status and open items are in `visual-audit.md`; manual acceptance records are
written to `packages/knowledge/evidence/<id>.visual.json`.
