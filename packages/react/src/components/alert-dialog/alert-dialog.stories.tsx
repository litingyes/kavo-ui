import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { AlertDialog, type AlertDialogSize } from './alert-dialog';

const meta = {
  title: 'Components/AlertDialog',
  component: AlertDialog.Root,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof AlertDialog.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

function Example({
  defaultOpen = false,
  size,
}: {
  defaultOpen?: boolean;
  size?: AlertDialogSize;
}): React.ReactElement {
  return (
    <AlertDialog.Root defaultOpen={defaultOpen}>
      <AlertDialog.Trigger variant="destructive">Delete project</AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop />
        <AlertDialog.Content size={size}>
          <AlertDialog.Header>
            <AlertDialog.Title>Delete project?</AlertDialog.Title>
            <AlertDialog.Description>
              This permanently removes every file in the project. This action cannot be undone.
            </AlertDialog.Description>
          </AlertDialog.Header>
          <AlertDialog.Footer>
            <AlertDialog.Close variant="secondary">Cancel</AlertDialog.Close>
            <AlertDialog.Close variant="destructive">Delete</AlertDialog.Close>
          </AlertDialog.Footer>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}

export const Default: Story = {
  render: () => <Example />,
};

export const Open: Story = {
  render: () => <Example defaultOpen />,
};

export const Large: Story = {
  render: () => <Example defaultOpen size="lg" />,
};
