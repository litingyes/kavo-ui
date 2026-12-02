import { Toolbar } from '@kavo-ui/react';

export function Formatting() {
  return (
    <Toolbar.Root aria-label="Formatting">
      <Toolbar.Button pressed>Bold</Toolbar.Button>
      <Toolbar.Button>Italic</Toolbar.Button>
      <Toolbar.Input aria-label="Search" />
    </Toolbar.Root>
  );
}
