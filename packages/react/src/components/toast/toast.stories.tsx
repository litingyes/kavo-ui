import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Toast, useToast } from './toast';

const meta = {
  title: 'Components/Toast',
  component: Toast.Provider,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Toast.Provider>;

export default meta;
type Story = StoryObj<typeof meta>;

function Demo(): React.ReactElement {
  const { toast } = useToast();
  return (
    <button
      type="button"
      onClick={() =>
        toast({ title: 'Saved', description: 'Your changes were saved.', duration: 5000 })
      }
    >
      Show toast
    </button>
  );
}

export const Default: Story = {
  render: () => (
    <Toast.Provider>
      <Demo />
      <Toast.Viewport />
    </Toast.Provider>
  ),
};

export const Open: Story = {
  render: () => (
    <Toast.Provider>
      <Toast.Viewport />
      <Toast.Root duration={0}>
        <Toast.Title>Saved</Toast.Title>
        <Toast.Description>Your changes were saved.</Toast.Description>
        <Toast.Close>Dismiss</Toast.Close>
      </Toast.Root>
    </Toast.Provider>
  ),
};
