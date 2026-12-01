import { Field, Input } from '@kavo-ui/react';

export function FieldWithInput(): React.ReactElement {
  return (
    <Field.Root required>
      <Field.Label>Workspace name</Field.Label>
      <Input placeholder="Acme" />
      <Field.Description>This appears in your workspace URL.</Field.Description>
    </Field.Root>
  );
}
