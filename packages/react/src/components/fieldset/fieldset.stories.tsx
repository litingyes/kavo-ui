import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Field } from '../field';
import { Input } from '../input';
import { Fieldset } from './fieldset';

const meta = {
  title: 'Components/Fieldset',
  component: Fieldset.Root,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Fieldset.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Fieldset.Root style={{ width: 'min(22rem, 80vw)' }}>
      <Fieldset.Legend>Notifications</Fieldset.Legend>
      <Field.Root>
        <Field.Label>Email</Field.Label>
        <Input type="email" placeholder="you@example.com" />
      </Field.Root>
      <Field.Root>
        <Field.Label>Workspace</Field.Label>
        <Input placeholder="Acme" />
      </Field.Root>
    </Fieldset.Root>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Fieldset.Root disabled style={{ width: 'min(22rem, 80vw)' }}>
      <Fieldset.Legend>Billing</Fieldset.Legend>
      <Field.Root>
        <Field.Label>Company</Field.Label>
        <Input placeholder="Acme" />
      </Field.Root>
      <Field.Root>
        <Field.Label>VAT ID</Field.Label>
        <Input placeholder="EU123456789" />
      </Field.Root>
    </Fieldset.Root>
  ),
};
