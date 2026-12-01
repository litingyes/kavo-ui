import type { Meta, StoryObj } from '@storybook/react';
import { Field } from '../field';
import { Input } from './input';

const meta = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  args: {
    placeholder: 'Enter a value',
    'aria-label': 'Example input',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gap: 'var(--kavo-space-3)',
        width: 'min(20rem, 80vw)',
      }}
    >
      <Input aria-label="Small input" size="sm" placeholder="Small" />
      <Input aria-label="Medium input" size="md" placeholder="Medium" />
      <Input aria-label="Large input" size="lg" placeholder="Large" />
    </div>
  ),
};

export const Invalid: Story = {
  args: {
    'aria-label': 'Invalid email',
    defaultValue: 'invalid-email',
    invalid: true,
  },
};

export const Disabled: Story = {
  args: {
    'aria-label': 'Disabled input',
    defaultValue: 'Disabled',
    disabled: true,
  },
};

export const ReadOnly: Story = {
  args: {
    'aria-label': 'Read only input',
    defaultValue: 'Read only',
    readOnly: true,
  },
};

export const WithField: Story = {
  render: () => (
    <Field.Root>
      <Field.Label>Email</Field.Label>
      <Input type="email" placeholder="alex@example.com" />
      <Field.Description>We will never share your email.</Field.Description>
    </Field.Root>
  ),
};
