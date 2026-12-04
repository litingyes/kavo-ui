# T2 — Bulk deactivate

Add page-level selection and a destructive bulk action to the Members table.

## Contract

- Add a header checkbox with the accessible name `Select all members on this page`. It selects only
  the rows on the current page.
- Add one checkbox per row with the accessible name `Select <member name>`.
- Add a button named `Deactivate selected` above or below the table. It is disabled when nothing is
  selected.
- Activating it opens an `AlertDialog` (role `alertdialog`) titled `Deactivate members?` with a
  description and two buttons: `Cancel` and `Deactivate`.
- Confirming marks every selected member as `Inactive` (the status badge text), clears the
  selection, disables `Deactivate selected` again, and shows a toast whose title contains
  `<count> members deactivated`.
- Cancelling changes nothing.
- Only the current page is selected and affected. Members on other pages keep their status.

## Do not

- Do not change the seed data, the columns other than adding selection, or the single-row delete
  action.
- Do not add a dependency or a second UI library.
- Do not make the header checkbox select members on every page.

## Acceptance

- Selecting all on page 1 and confirming makes Ada Lovelace's badge read `Inactive`, shows a toast
  containing `10 members deactivated`, unchecks the header checkbox and disables the action.
- Page 2 still shows Radia Perlman as `Active`.
- Reopening and cancelling leaves Ada Lovelace as `Active`.
