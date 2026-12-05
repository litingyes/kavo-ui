import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Button } from '../button';
import { Field } from '../field';
import { Input } from '../input';
import type { FormValues } from '../../unstyled';
import { Form } from './form';

const meta = {
  title: 'Components/Form',
  component: Form,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

const requiredName = (value: unknown): string | undefined =>
  typeof value === 'string' && value.length > 0 ? undefined : 'Name is required.';

const validEmail = (value: unknown): string | undefined =>
  typeof value === 'string' && value.includes('@') ? undefined : 'Enter a valid email.';

function Submitted(): React.ReactElement {
  const [submitted, setSubmitted] = React.useState<FormValues | null>(null);

  return (
    <Form
      aria-label="Profile"
      style={{ width: 'min(22rem, 80vw)' }}
      onFormSubmit={(values) => setSubmitted(values)}
    >
      <Field.Root name="name">
        <Field.Label>Name</Field.Label>
        <Input placeholder="Ada Lovelace" />
      </Field.Root>
      <Field.Root name="email">
        <Field.Label>Email</Field.Label>
        <Input type="email" placeholder="ada@example.com" />
      </Field.Root>
      <div>
        <Button type="submit">Save profile</Button>
      </div>
      {submitted ? <pre>{JSON.stringify(submitted)}</pre> : null}
    </Form>
  );
}

export const Default: Story = {
  render: () => <Submitted />,
};

export const Validation: Story = {
  render: () => (
    <Form
      aria-label="Validation form"
      validationMode="onBlur"
      style={{ width: 'min(22rem, 80vw)' }}
      onFormSubmit={() => {}}
    >
      <Field.Root name="name" validate={requiredName}>
        <Field.Label>Name</Field.Label>
        <Input placeholder="Ada Lovelace" />
        <Field.Error />
      </Field.Root>
      <div>
        <Button type="submit">Continue</Button>
      </div>
    </Form>
  ),
};

export const NativeValidation: Story = {
  render: () => (
    <Form
      aria-label="Native validation"
      style={{ width: 'min(22rem, 80vw)' }}
      onFormSubmit={() => {}}
    >
      <Field.Root name="email" required validate={validEmail}>
        <Field.Label>Email</Field.Label>
        <Input type="email" placeholder="ada@example.com" />
        <Field.Error />
      </Field.Root>
      <div>
        <Button type="submit">Save</Button>
      </div>
    </Form>
  ),
};

export const ServerErrors: Story = {
  render: () => (
    <Form
      aria-label="Server errors"
      errors={{ email: 'This email is already in use.' }}
      style={{ width: 'min(22rem, 80vw)' }}
      onFormSubmit={() => {}}
    >
      <Field.Root name="email">
        <Field.Label>Email</Field.Label>
        <Input type="email" defaultValue="taken@example.com" />
        <Field.Error />
      </Field.Root>
      <div>
        <Button type="submit">Save</Button>
      </div>
    </Form>
  ),
};
