import { Button, Field, Form, Input } from '@kavo-ui/react';

export function ProfileExample(): React.ReactElement {
  return (
    <Form
      aria-label="Profile"
      validationMode="onBlur"
      onFormSubmit={(values) => {
        console.log(values);
      }}
    >
      <Field.Root
        name="email"
        validate={(value) =>
          typeof value === 'string' && value.includes('@') ? undefined : 'Enter a valid email.'
        }
      >
        <Field.Label>Email</Field.Label>
        <Input type="email" placeholder="ada@example.com" />
        <Field.Error />
      </Field.Root>
      <Button type="submit">Save profile</Button>
    </Form>
  );
}
