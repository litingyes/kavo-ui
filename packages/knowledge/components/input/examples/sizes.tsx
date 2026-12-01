import { Field, Input } from '@kavo-ui/react';

export function InputSizes(): React.ReactElement {
  return (
    <div style={{ display: 'grid', gap: 'var(--kavo-space-4)' }}>
      <Field.Root>
        <Field.Label>Small</Field.Label>
        <Input size="sm" placeholder="sm" />
      </Field.Root>
      <Field.Root>
        <Field.Label>Medium</Field.Label>
        <Input size="md" placeholder="md" />
      </Field.Root>
      <Field.Root>
        <Field.Label>Large</Field.Label>
        <Input size="lg" placeholder="lg" />
      </Field.Root>
    </div>
  );
}
