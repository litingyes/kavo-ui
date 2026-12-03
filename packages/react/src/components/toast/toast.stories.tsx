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

function ManagerDemo(): React.ReactElement {
  const { toast, update, promise } = useToast();
  const [id, setId] = React.useState<string | null>(null);
  return (
    <>
      <button
        type="button"
        onClick={() => setId(toast({ id: 'save', title: 'Saving…', duration: 0 }))}
      >
        Show saving toast
      </button>
      <button
        type="button"
        onClick={() => {
          if (id) update(id, { title: 'Saved', description: 'Changes saved', duration: 5000 });
        }}
      >
        Complete save
      </button>
      <button
        type="button"
        onClick={() => {
          toast({ id: 'save', title: 'Saved again', description: 'Same id, updated in place' });
        }}
      >
        Dedupe same id
      </button>
      <button
        type="button"
        onClick={() => {
          void promise(
            new Promise<string>((resolve) => {
              setTimeout(() => resolve('Ada'), 800);
            }),
            {
              loading: 'Saving…',
              success: (name) => `Saved ${name}`,
              error: 'Save failed',
            },
          );
        }}
      >
        Run promise
      </button>
      <Toast.Viewport />
    </>
  );
}

function PauseDemo(): React.ReactElement {
  const { toast } = useToast();
  return (
    <>
      <button
        type="button"
        onClick={() =>
          toast({ title: 'Timed toast', description: 'Hover to pause', duration: 1500 })
        }
      >
        Show timed toast
      </button>
      <Toast.Viewport />
    </>
  );
}

export const Manager: Story = {
  render: () => (
    <Toast.Provider>
      <ManagerDemo />
    </Toast.Provider>
  ),
};

export const Pause: Story = {
  render: () => (
    <Toast.Provider>
      <PauseDemo />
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
        <Toast.Action>Undo</Toast.Action>
        <Toast.Close>Dismiss</Toast.Close>
      </Toast.Root>
    </Toast.Provider>
  ),
};
