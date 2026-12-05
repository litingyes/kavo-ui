# Accessibility traceability matrix (v0.1 beta)

This matrix answers one concrete question: **On what basis do we say a given accessibility
requirement is met?**

> This file records the v0.1 baseline evidence and keeps appending Base UI parity and Wave 7
> components, tests and ARIA snapshots; the current totals are in the README. All components are
> still beta; stable requires manual VoiceOver evidence.

Current evidence:

- **636** Vitest tests (kernel / contract / React bindings / tokens / knowledge / CLI / style
  contract).
- **1997** Playwright tests pass (403 skipped by project condition): Chromium, Firefox, WebKit,
  mobile-webkit; 2400 in total.
- **169** component/pattern-level axe scans (light/dark) with zero violations.
- **30** ARIA snapshots: Dialog, Tabs, Field, Form, selection controls, Collapsible, Accordion,
  Toolbar, AlertDialog, Progress, Select, Menu (including submenu), Combobox, NavigationMenu, Toast,
  Drawer, Table, Pagination, Breadcrumb.
- `kavo validate --trace`: 44 components + 5 patterns, 313 behaviors (243 `must`), 0 missing.

Manual VoiceOver/Safari evidence is not recorded yet, so all components stay **beta** and are not
marked stable. 9 formerly experimental components passed the beta gate in the Wave 7 evidence
wrap-up.

| Component      | Requirement                                  | Vitest evidence                       | Playwright / axe evidence                              | Manual  |
| -------------- | -------------------------------------------- | ------------------------------------- | ------------------------------------------------------ | ------- |
| Select         | combobox + listbox + keyboard                | `select.*`                            | `select.spec.ts`, axe, ARIA snapshot                   | Pending |
| Menu           | menu / menuitem / submenu / checkbox / radio | `menu.*`                              | `menu.spec.ts`, axe, ARIA snapshot (including submenu) | Pending |
| Context Menu   | contextmenu / Shift+F10 / submenu            | `context-menu.*`                      | `context-menu.spec.ts`, axe                            | Pending |
| Menubar        | menubar + roving focus + submenu             | `menubar.*`                           | `menubar.spec.ts`, axe                                 | Pending |
| Combobox       | combobox + aria-activedescendant             | `combobox.*`                          | `combobox.spec.ts`, axe, ARIA snapshot                 | Pending |
| Autocomplete   | filtered suggestions                         | `autocomplete.*`                      | `autocomplete.spec.ts`, axe                            | Pending |
| NavigationMenu | nav + region + hover                         | `navigation-menu.*`                   | `navigation-menu.spec.ts`, axe, ARIA snapshot          | Pending |
| Toast          | status + aria-live + auto-dismiss + pause    | `toast.*`                             | `toast.spec.ts`, axe, ARIA snapshot, pause hover/focus | Pending |
| Drawer         | dialog + side + focus management             | `drawer.*`                            | `drawer.spec.ts`, axe, ARIA snapshot                   | Pending |
| Button         | native button + default type                 | `button.native-element`               | `button.spec.ts` primary                               | Pending |
| Button         | accessible name                              | `button.accessible-name`              | `button.spec.ts` role/name                             | Pending |
| Button         | Enter/Space activation                       | `button.keyboard-activation`          | native button + keyboard focus test                    | Pending |
| Button         | disabled does not fire                       | `button.disabled`                     | `button.spec.ts` disabled                              | Pending |
| Button         | loading → aria-busy + disabled               | `button.loading-state`                | `button.spec.ts` loading                               | Pending |
| Button         | visible focus ring                           | CSS contract                          | `button.spec.ts` focus ring (Chromium/Firefox/WebKit)  | Pending |
| Field          | label association                            | `field.label-association`             | `field.spec.ts` label + ARIA field tree                | Pending |
| Field          | description/error association                | `field.description-error-association` | `field.spec.ts` invalid wiring                         | Pending |
| Field          | invalid → aria-invalid + alert               | `field.invalid-state`                 | `field.spec.ts` + axe                                  | Pending |
| Field          | required native semantics                    | `field.required-state`                | `field.spec.ts` + axe                                  | Pending |
| Field          | disabled/readOnly                            | `field.disabled-readonly`             | `field.spec.ts`                                        | Pending |
| Field          | visual asterisk aria-hidden                  | `field.required-indicator-hidden`     | axe label rule                                         | Pending |
| Input          | native input                                 | `input.standalone`                    | `field.spec.ts` sizes/read-only                        | Pending |
| Input          | Field label association                      | `input.label-association`             | `field.spec.ts` with-field                             | Pending |
| Input          | describedby                                  | `input.description-error-association` | `field.spec.ts` invalid                                | Pending |
| Input          | aria-invalid                                 | `input.invalid-state`                 | axe all inputs                                         | Pending |
| Input          | required                                     | `input.required-state`                | axe + `field.spec.ts`                                  | Pending |
| Input          | disabled/readOnly                            | `input.disabled-readonly`             | `field.spec.ts`                                        | Pending |
| Tabs           | roles and associations                       | `tabs.roles`                          | `tabs.spec.ts` + ARIA tabs tree                        | Pending |
| Tabs           | aria-selected/tabIndex                       | `tabs.selection`                      | `tabs.spec.ts`                                         | Pending |
| Tabs           | arrow keys/Home/End                          | `tabs.keyboard-navigation`            | `tabs.spec.ts` Chromium/Firefox/WebKit                 | Pending |
| Tabs           | manual activation                            | `tabs.manual-activation`              | `tabs.spec.ts`                                         | Pending |
| Tabs           | vertical orientation                         | `tabs.orientation`                    | `tabs.spec.ts` vertical                                | Pending |
| Tabs           | RTL                                          | `tabs.rtl`                            | `tabs.spec.ts` + `adapt.spec.ts`                       | Pending |
| Tabs           | disabled skipped                             | `tabs.disabled-skip`                  | `tabs.spec.ts` disabled                                | Pending |
| Dialog         | accessible name                              | `dialog.accessible-name`              | `dialog.spec.ts` + ARIA dialog tree                    | Pending |
| Dialog         | focus enters                                 | `dialog.focus-enters`                 | `dialog.spec.ts` Cancel focused                        | Pending |
| Dialog         | focus trap                                   | `dialog.focus-trap`                   | `dialog.spec.ts` Tab/Shift+Tab                         | Pending |
| Dialog         | focus restore                                | `dialog.focus-restore`                | `dialog.spec.ts` trigger focused (including WebKit)    | Pending |
| Dialog         | Escape                                       | `dialog.escape-to-close`              | `dialog.spec.ts`                                       | Pending |
| Dialog         | outside press                                | `dialog.outside-press`                | `dialog.spec.ts` confirmation ignores outside          | Pending |
| Dialog         | scroll lock                                  | `dialog.scroll-lock`                  | `dialog.spec.ts` overflow hidden/restored              | Pending |
| Dialog         | background inert                             | `dialog.background-inert`             | `dialog.spec.ts` inert + axe                           | Pending |
| Dialog         | nested layers                                | `dialog.nested-layers`                | `dialog.spec.ts` nested                                | Pending |
| Dialog         | alertdialog                                  | `dialog.alertdialog`                  | `dialog.spec.ts` + axe                                 | Pending |
| Dialog         | controlled                                   | `dialog.controlled`                   | `dialog.spec.ts` defaultOpen                           | Pending |

## Wave 2 additional evidence

| Component   | Playwright / axe                                        | ARIA snapshot |
| ----------- | ------------------------------------------------------- | ------------- |
| Collapsible | `collapsible.spec.ts`, axe default/open/disabled        | Yes           |
| Accordion   | `accordion.spec.ts`, axe default/multiple/disabled      | Yes           |
| Separator   | `separator.spec.ts`, axe horizontal/vertical/decorative | No            |
| Avatar      | `avatar.spec.ts`, axe default/fallback/sizes            | Yes           |
| Progress    | `progress.spec.ts`, axe default/complete/indeterminate  | Yes           |
| Meter       | `meter.spec.ts`, axe default/poor                       | No            |
| Toolbar     | `toolbar.spec.ts`, axe default/vertical/disabled        | Yes           |
| AlertDialog | `alert-dialog.spec.ts`, axe open                        | Yes           |

## Wave 3 additional evidence

| Component   | Playwright / axe                                      | ARIA snapshot |
| ----------- | ----------------------------------------------------- | ------------- |
| Slider      | `slider.spec.ts`, axe default/range/vertical/disabled | Yes           |
| NumberField | `number-field.spec.ts`, axe default/bounds/disabled   | Yes           |
| OTPField    | `otp-field.spec.ts`, axe default/filled/disabled      | Yes           |
| ScrollArea  | `scroll-area.spec.ts`, axe default/horizontal/both    | No            |

## Wave 4 additional evidence

| Component   | Playwright / axe                               | ARIA snapshot |
| ----------- | ---------------------------------------------- | ------------- |
| Popover     | `popover.spec.ts`, axe default/open/with-arrow | Yes           |
| Tooltip     | `tooltip.spec.ts`, axe open/with-arrow         | Yes           |
| PreviewCard | `preview-card.spec.ts`, axe open/with-arrow    | Yes           |

## Wave 7 additional evidence

| Component  | Playwright / axe                                             | ARIA snapshot |
| ---------- | ------------------------------------------------------------ | ------------- |
| Card       | `card.spec.ts`, axe default light/dark                       | No            |
| Badge      | `badge.spec.ts`, axe variants light/dark                     | No            |
| Skeleton   | `skeleton.spec.ts`, axe text light/dark, reduced motion      | No            |
| Empty      | `empty.spec.ts`, axe default light/dark                      | No            |
| Table      | `table.spec.ts`, axe default light/dark, sort keyboard       | Yes           |
| Pagination | `pagination.spec.ts`, axe default light/dark, links/disabled | Yes           |
| Breadcrumb | `breadcrumb.spec.ts`, axe default light/dark                 | Yes           |
| DataTable  | `data-table.spec.ts`, axe light/dark                         | No            |

Wave 7 also corrected the `verification.a11y.axe` metadata of 9 formerly experimental components and
added dark axe cases for autocomplete / context-menu / menubar; those components were promoted to
beta together after the gates passed.
Checkbox gained `checkbox.accessible-name`: `aria-label` / `aria-labelledby` / `aria-describedby`
are forwarded to the native input, for cases such as table selection with no visible label.

## Notes

- Accessibility requirements are now defined by `packages/primitives/src/<id>/contract.ts`;
  `contract.test.ts` and `packages/react/unstyled/<id>/*.test.tsx` provide the evidence together; the
  framework layer only handles rendering.
- Passing axe does not equal full compliance; the "Manual" column is a necessary condition for
  stable.
- Playwright's WebKit uses Option+Tab to emulate Safari's Full Keyboard Access; mobile skips the
  desktop Tab assertions.
- Visual acceptance has two layers: the computed-style contract enters CI
  (`tests/browser/style.spec.ts`); the model review is based on `pnpm visual:capture` screenshots and
  written into `verification.visualReview`; pixel baselines run only locally with `VISUAL=1`.
- The manual review steps are in `manual-checklist.md`; results are written into
  `packages/knowledge/evidence/`.
