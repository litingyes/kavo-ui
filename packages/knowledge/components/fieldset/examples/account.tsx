import { Field, Fieldset, Input } from '@kavo-ui/react';

export function AccountExample(): React.ReactElement {
  return (
    <Fieldset.Root>
      <Fieldset.Legend>Account</Fieldset.Legend>
      <Field.Root name="name">
        <Field.Label>Name</Field.Label>
        <Input placeholder="Ada Lovelace" />
      </Field.Root>
      <Field.Root name="email">
        <Field.Label>Email</Field.Label>
        <Input type="email" placeholder="ada@example.com" />
      </Field.Root>
    </Fieldset.Root>
  );
}
