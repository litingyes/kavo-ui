import { Field } from '@kavo-ui/react';

export function FieldValidation(): React.ReactElement {
  return (
    <Field.Root
      name="email"
      validationMode="onBlur"
      validate={(value) =>
        typeof value === 'string' && value.includes('@') ? undefined : 'Enter a valid email.'
      }
    >
      <Field.Label>Email</Field.Label>
      <Field.Control type="email" placeholder="ada@example.com" />
      <Field.Description>We will never share your email.</Field.Description>
      <Field.Error />
    </Field.Root>
  );
}
