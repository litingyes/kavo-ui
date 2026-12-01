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
