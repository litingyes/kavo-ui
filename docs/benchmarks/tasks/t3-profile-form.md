# T3 — Profile validation

Validate the settings profile form before saving.

## Contract

- The profile form has the fields `Name` and `Email`, already present in the app.
- On submit, validate:
  - `Name` is required. Error text: `Name is required`.
  - `Email` must contain `@`. Error text: `Enter a valid email.`
- Render both errors with `role="alert"` (Kavo's `Field.Error` already does this).
- Opt out of native constraint validation (`noValidate` on the form) so the custom messages are
  shown instead of the browser's native tooltip.
- While invalid, do not show a success toast and do not reset the form.
- When both fields are valid, show a success toast titled `Profile saved`.
- Keep the defaults in place on first render; the user may change either field.

## Do not

- Do not change the members screen or the seed data.
- Do not add a dependency, a validation library, or a new screen.
- Do not remove the existing form fields or their labels.

## Acceptance

- Submitting with an empty name and `not-an-email` shows `Name is required` and
  `Enter a valid email.` and no status toast.
- Filling `Grace Hopper` and `grace@example.com` and submitting shows `Profile saved`.
