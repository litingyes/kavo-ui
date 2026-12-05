import type { Meta, StoryObj } from '@storybook/react';
import { DialogFormExample } from '@kavo-ui/knowledge/patterns/dialog-form/examples/dialog-form';
import { Dialog } from './dialog';

const meta = {
  title: 'Patterns/DialogForm',
  component: Dialog.Root,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Dialog.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DialogForm: Story = {
  render: () => <DialogFormExample />,
};

export const DialogFormOpen: Story = {
  render: () => <DialogFormExample defaultOpen />,
};
