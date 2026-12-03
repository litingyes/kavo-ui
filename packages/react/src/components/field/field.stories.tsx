import type { Meta, StoryObj } from '@storybook/react';
import { Field } from './field';
import { Input } from '../input';

const meta = {
  title: 'Components/Field',
  component: Field.Root,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Field.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Field.Root>
      <Field.Label>Display name</Field.Label>
      <Input placeholder="Alex Morgan" />
    </Field.Root>
  ),
};

export const WithDescription: Story = {
  render: () => (
    <Field.Root>
      <Field.Label>Email</Field.Label>
      <Input type="email" placeholder="alex@example.com" />
      <Field.Description>We will never share your email.</Field.Description>
    </Field.Root>
  ),
};

export const Required: Story = {
  render: () => (
    <Field.Root required>
      <Field.Label>Workspace name</Field.Label>
      <Input placeholder="Acme" />
      <Field.Description>This appears in your workspace URL.</Field.Description>
    </Field.Root>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field.Root invalid required>
      <Field.Label>Email</Field.Label>
      <Input type="email" defaultValue="invalid-email" />
      <Field.Error>Enter a valid email address.</Field.Error>
    </Field.Root>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Field.Root disabled>
      <Field.Label>Workspace slug</Field.Label>
      <Input defaultValue="acme" />
      <Field.Description>Contact support to change the slug.</Field.Description>
    </Field.Root>
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <Field.Root readOnly>
      <Field.Label>Account ID</Field.Label>
      <Input defaultValue="acc_01HZX9" />
    </Field.Root>
  ),
};

export const Validation: Story = {
  render: () => (
    <Field.Root
      name="email"
      validationMode="onBlur"
      validate={(value) =>
        typeof value === 'string' && value.includes('@') ? undefined : 'Enter a valid email.'
      }
    >
      <Field.Item>
        <Field.Label>Email</Field.Label>
        <Field.Control type="email" placeholder="alex@example.com" />
        <Field.Description>We will never share your email.</Field.Description>
      </Field.Item>
      <Field.Validity>
        <Field.Error />
      </Field.Validity>
    </Field.Root>
  ),
};
