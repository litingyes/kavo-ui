# T1 — Role filter

Add a single-select role filter to the Members screen and make it compose with the existing search.

## Contract

- Put the filter in the members toolbar, next to the search field.
- Use `Select` from `@kavo-ui/react`. The trigger must have the accessible name `Role`.
- Options: `All`, `Admin`, `Editor`, `Viewer`. Default: `All`.
- The filter applies together with the search field. Changing the search or the role resets the
  table to page 1.
- When the combination yields no members, show the `Empty` state. Its title must contain
  `No members match`, and it must offer a button named `Clear filters`.
- `Clear filters` resets the search to an empty string, the role to `All`, and the page to 1.
- The existing result count and pagination must keep reflecting the filtered list.

## Do not

- Do not change the seed data, the delete flow, the settings screen or the table columns.
- Do not add a dependency, a second UI library, or a new routed page.

## Acceptance

- Selecting `Admin` shows Ada Lovelace and hides Alan Turing (Editor); adding the search `Grace`
  narrows the list to Grace Hopper.
- Opening page 2 and then choosing `Admin` returns to page 1.
- Searching `zzz` with a role selected shows the empty state; `Clear filters` restores the full list
  and empties the search field.
