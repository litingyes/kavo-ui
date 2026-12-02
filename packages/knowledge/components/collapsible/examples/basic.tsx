import { Collapsible } from '@kavo-ui/react';

export function Details() {
  return (
    <Collapsible.Root>
      <Collapsible.Trigger>Release notes</Collapsible.Trigger>
      <Collapsible.Panel>Version 0.2 adds the disclosure primitives.</Collapsible.Panel>
    </Collapsible.Root>
  );
}
