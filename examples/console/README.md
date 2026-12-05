# Kavo Console — standalone consumer example

This app exists to prove that Kavo can be consumed like a real package: it installs the built
tarballs from `.artifacts/pack`, never the workspace source, and builds a small members/settings
console with the public React API.

It is **not published** and not part of the root pnpm workspace. `@kavo-ui/*` packages are
`private: true` until the publish wave.

## Requirements

- Node 26
- pnpm 12.23.0 (pinned in `package.json`)

## Install from packed tarballs

From the repository root:

```bash
pnpm build
pnpm --dir examples/console run setup
pnpm --dir examples/console run check:install
```

`setup` runs `pack:verify` at the root, writes the tarball overrides into `pnpm-workspace.yaml`,
and installs. `check:install` fails if any `@kavo-ui/*` package resolves to `packages/*` instead of
a packed tarball.

## Styles

Import the tokens and component styles once, in the app entry:

```ts
import '@kavo-ui/tokens/css';
import '@kavo-ui/react/styles.css';
```

Theme is set on the document element: `<html data-kavo-theme="light">` or `"dark"`.

## Use the components

```tsx
import { Button, Card, Field, Input } from '@kavo-ui/react';

<Card.Root>
  <Card.Header>
    <Card.Title>Profile</Card.Title>
  </Card.Header>
  <Card.Content>
    <Field.Root>
      <Field.Label>Name</Field.Label>
      <Input />
    </Field.Root>
    <Button>Save</Button>
  </Card.Content>
</Card.Root>;
```

Rules that keep generated UI consistent with the system:

- Compose existing parts. Do not reimplement a button, input, table, dialog or menu with raw HTML.
- Use native semantics for form controls and composite ARIA only for overlays and composite widgets.
- Style with `kavo-*` classes and `data-kavo-*` attributes emitted by the components, and with
  `--kavo-*` CSS variables. Do not hardcode colors, radii, shadows or durations.
- There is no `asChild` or polymorphic API; compose explicit parts.
- An icon-only button needs an accessible name. A dialog needs `Dialog.Title` or `aria-label`.

## Commands

```bash
pnpm dev          # Vite dev server
pnpm build        # typecheck + production build
pnpm preview      # preview the production build on 127.0.0.1:4173
pnpm typecheck
pnpm test         # Vitest + Testing Library
pnpm ssr          # SSR build + render smoke test
```

## CLI (optional)

Install the CLI in a project that has Kavo packages:

```bash
pnpm add -D @kavo-ui/cli
pnpm exec kavo list
pnpm exec kavo inspect dialog --section intent,behavior,api
pnpm exec kavo inspect dialog --section guide,examples
pnpm exec kavo search "confirmation"
```

Guides and example source are embedded in the installed `@kavo-ui/knowledge` bundle, so `inspect`
works without the Kavo repository.

`kavo validate` is a repository-maintainer command; project-level validation is not shipped yet.

## Known limitations

- No npm publish yet; the tarballs are produced locally by `pnpm pack:verify`.
- No project-level `validate`; use the app's typecheck and tests for now.
- The example is intentionally small — it is a consumption proof, not a template to copy.
