import type { Meta, StoryObj } from '@storybook/react';
import { SelectFieldExample } from '@kavo-ui/knowledge/patterns/select-field/examples/select-field';
import { Form } from '../form';

const meta = {
  title: 'Patterns/SelectField',
  component: Form,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SelectField: Story = {
  render: () => <SelectFieldExample />,
};
