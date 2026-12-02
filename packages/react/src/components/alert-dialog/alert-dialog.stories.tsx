import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { AlertDialog } from './alert-dialog';

const meta = {
  title: 'Components/AlertDialog',
  component: AlertDialog.Root,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof AlertDialog.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

function Example({ defaultOpen = false }: { defaultOpen?: boolean }) {
  return (
    <AlertDialog.Root defaultOpen={defaultOpen}>
      <AlertDialog.Trigger>Delete project</AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop />
        <AlertDialog.Content>
          <AlertDialog.Title>Delete project?</AlertDialog.Title>
          <AlertDialog.Description>
            This permanently removes every file in the project. This action cannot be undone.
          </AlertDialog.Description>
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 'var(--kavo-space-2)',
              paddingBlockStart: 'var(--kavo-space-2)',
            }}
          >
            <AlertDialog.Close>Cancel</AlertDialog.Close>
            <button
              type="button"
              style={{
                padding: 'var(--kavo-space-2) var(--kavo-space-3)',
                border: 0,
                borderRadius: 'var(--kavo-radius-md)',
                background: 'var(--kavo-color-danger)',
                color: 'var(--kavo-color-text-on-danger)',
                font: 'inherit',
                cursor: 'pointer',
              }}
            >
              Delete
            </button>
          </div>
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
