# Manual accessibility review checklist

This checklist covers the manual verification from beta → stable. Automation (axe, ARIA snapshot,
Playwright keyboard tests) cannot replace the experience of real assistive technology.

## Environment

- macOS + Safari (latest stable release).
- VoiceOver (`Command + F5`).
- Browser zoom at 200% and 400%.
- System Increase Contrast / forced colors (where available).
- Reduced motion (System Settings → Accessibility → Display → Reduce motion).

## 1. Keyboard-only

- [ ] Tabbing from the top of the page reaches every interactive element.
- [ ] The focus ring is clearly visible and has enough contrast in light/dark.
- [ ] There are no keyboard traps (except inside a Dialog, which Escape exits).
- [ ] Enter/Space activates buttons.
- [ ] Tabs: arrow keys move, Home/End, Enter/Space in manual mode, disabled skipped.
- [ ] Dialog: focus enters on open; Tab/Shift+Tab cycles; Escape closes; focus returns to the trigger
      after closing.
- [ ] Nested Dialog: Escape closes only the top layer; the parent Dialog stays open.

## 2. VoiceOver + Safari

- [ ] A button announces its name, role and state (disabled/loading).
- [ ] Field/Input announces label, description, error, required/invalid.
- [ ] Errors are announced when they appear (role=alert), without repeated bombardment.
- [ ] Tabs announces tablist, tab and selected state; after switching panels the panel content can be
      read.
- [ ] Opening a Dialog announces dialog/alertdialog, name and description; background content is
      unreachable.
- [ ] After a Dialog closes focus returns to the trigger and the VoiceOver cursor position is
      sensible.
- [ ] Icon buttons have an aria-label; decorative icons are not announced.

## 3. Zoom and reflow

- [ ] 200% zoom: content does not overlap or get clipped.
- [ ] 400% zoom / 320px width: no horizontal scrolling (except tables/code blocks).
- [ ] On small screens the Dialog width is constrained and the footer buttons are operable.

## 4. Forced colors and reduced motion

- [ ] Under forced colors, borders, focus and disabled states are still distinguishable.
- [ ] With reduced motion, Dialog open/close does not depend on animation and works.
- [ ] No state is conveyed by color alone.

## 5. RTL (where applicable)

- [ ] Tabs horizontal arrow keys follow the visual direction.
- [ ] Spacing, borders and icon direction are correct.
- [ ] The Dialog footer button order is sensible.

## 6. Evidence record

Write the results to `packages/knowledge/evidence/<component>.manual.json` and reference/copy them in
the manifest's `verification.a11y.manual`:

```json
{
  "component": "dialog",
  "version": "0.1.0",
  "date": "2026-12-01",
  "reviewer": "Liting",
  "environment": "macOS 26, Safari 26, VoiceOver",
  "result": "pass",
  "notes": "Focus enters title, Escape closes, focus returns to trigger, background not reachable.",
  "issues": []
}
```

Rules:

- Only `result: "pass"` counts as stable evidence.
- When unresolved problems remain write `fail` and list them in `issues`; the component stays beta.
- Every piece of evidence records the date, environment and reviewer; no record means no
  verification.
