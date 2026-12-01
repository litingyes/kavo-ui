import { Button } from '@kavo-ui/react';

export function ButtonVariants(): React.ReactElement {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--kavo-space-3)' }}>
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Delete</Button>
    </div>
  );
}
