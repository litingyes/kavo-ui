# T4 — Invite member

Add an invite-member dialog to the Members screen.

## Contract

- Add a `Button` named `Invite member` to the members screen header or toolbar.
- Activating it opens a dialog (role `dialog`) titled `Invite member`.
- The dialog contains:
  - a `Name` field (required),
  - an `Email` field (required, must contain `@`),
  - a `Role` single select (`Admin`, `Editor`, `Viewer`),
  - a `Send invite` button and a `Cancel` button.
- Field errors use `role="alert"` with the texts `Name is required` and `Enter a valid email.`.
- On a valid submit:
  - add the member to the top of the list with status `Invited`,
  - close the dialog and show page 1 again,
  - show a toast titled `Invitation sent to <email>`,
  - return focus to the `Invite member` button.
- On `Cancel`, close the dialog without adding a member.

## Do not

- Do not change the seed data, the delete flow or the settings screen.
- Do not add a dependency or a second UI library.
- Do not submit through a full page reload.

## Acceptance

- Submitting the empty dialog shows both alert messages.
- Filling `Mary Jackson`, `mary@example.com`, role `Admin`, and sending adds a row with the
  `Invited` badge, shows the toast, closes the dialog and focuses `Invite member` again.
