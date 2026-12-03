# Manual accessibility evidence

Store one file per component review: `<component>.manual.json`.

A review only counts for the stable gate when `result` is `"pass"`. Use `"fail"` when a problem
remains and list it in `issues`.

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

The same shape is accepted by the manifest's `verification.a11y.manual` array. The pilot
components intentionally have no pass evidence yet; they remain beta.

## Visual review evidence

Visual review is a screenshot review. Capture the images with `pnpm visual:capture`, then record
one file per component: `<component>.visual.json`. A review only counts for the stable gate when
`result` is `"pass"`. The same shape is accepted by the manifest's `verification.visualReview`
array.

```json
{
  "component": "checkbox",
  "version": "0.1.0",
  "date": "2026-12-05",
  "environment": "storybook-static, Chromium 143, 1280x720",
  "reviewer": "model:deepseek-v4.1-flash",
  "result": "pass",
  "themes": ["light", "dark"],
  "screenshots": ["packages/knowledge/evidence/visual/checkbox/light.png"],
  "notes": "Native input hidden; 2px focus ring visible.",
  "issues": []
}
```

The checklist and rule ids live in `docs/quality/delivery-standard.zh.md`.
