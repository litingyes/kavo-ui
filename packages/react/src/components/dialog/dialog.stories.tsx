import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Button } from '../button';
import { Field } from '../field';
import { Input } from '../input';
import { Dialog } from './dialog';

const meta = {
  title: 'Components/Dialog',
  component: Dialog.Root,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Dialog.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

function OpenDialog(): React.ReactElement {
  return (
    <Dialog.Root defaultOpen>
      <Dialog.Trigger>Open dialog</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>Invite teammates</Dialog.Title>
            <Dialog.Description>
              Add people to your workspace. You can change their role later.
            </Dialog.Description>
          </Dialog.Header>
          <Dialog.Footer>
            <Dialog.Close>Cancel</Dialog.Close>
            <Button>Send invite</Button>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function ConfirmationDialog(): React.ReactElement {
  const cancelRef = React.useRef<HTMLButtonElement>(null);

  return (
    <Dialog.Root defaultOpen closeOnOutsidePress={false}>
      <Dialog.Trigger variant="destructive">Delete project</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Content role="alertdialog" initialFocusRef={cancelRef} size="sm">
          <Dialog.Header>
            <Dialog.Title>Delete project?</Dialog.Title>
            <Dialog.Description>
              This permanently deletes the project and all of its data. This action cannot be
              undone.
            </Dialog.Description>
          </Dialog.Header>
          <Dialog.Footer>
            <Dialog.Close ref={cancelRef}>Cancel</Dialog.Close>
            <Dialog.Close variant="destructive">Delete project</Dialog.Close>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function FormDialog(): React.ReactElement {
  return (
    <Dialog.Root defaultOpen>
      <Dialog.Trigger>Edit profile</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>Edit profile</Dialog.Title>
            <Dialog.Description>Update your display name and email.</Dialog.Description>
          </Dialog.Header>
          <div style={{ display: 'grid', gap: 'var(--kavo-space-4)' }}>
            <Field.Root>
              <Field.Label>Display name</Field.Label>
              <Input defaultValue="Alex Morgan" />
            </Field.Root>
            <Field.Root>
              <Field.Label>Email</Field.Label>
              <Input type="email" defaultValue="alex@example.com" />
              <Field.Description>Used for workspace notifications.</Field.Description>
            </Field.Root>
          </div>
          <Dialog.Footer>
            <Dialog.Close>Cancel</Dialog.Close>
            <Button>Save changes</Button>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function LongContentDialog(): React.ReactElement {
  return (
    <Dialog.Root defaultOpen>
      <Dialog.Trigger>Read policy</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>Data processing policy</Dialog.Title>
            <Dialog.Description>
              The dialog content scrolls while the header and footer stay available.
            </Dialog.Description>
          </Dialog.Header>
          <div style={{ display: 'grid', gap: 'var(--kavo-space-3)' }}>
            {Array.from({ length: 16 }, (_, index) => (
              <p key={index} style={{ margin: 0, color: 'var(--kavo-color-text-secondary)' }}>
                Section {index + 1}. Kavo processes workspace data to render the interface and
                provide collaboration features. Access is limited to authorized members.
              </p>
            ))}
          </div>
          <Dialog.Footer>
            <Dialog.Close>Close</Dialog.Close>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function NestedDialog(): React.ReactElement {
  return (
    <Dialog.Root defaultOpen>
      <Dialog.Trigger>Open outer</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>Project settings</Dialog.Title>
            <Dialog.Description>
              This dialog stays open when the nested confirmation closes.
            </Dialog.Description>
          </Dialog.Header>
          <Dialog.Root>
            <Dialog.Trigger>Archive project</Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Backdrop />
              <Dialog.Content role="alertdialog" size="sm">
                <Dialog.Header>
                  <Dialog.Title>Archive project?</Dialog.Title>
                  <Dialog.Description>
                    Archived projects are read-only until restored.
                  </Dialog.Description>
                </Dialog.Header>
                <Dialog.Footer>
                  <Dialog.Close>Cancel</Dialog.Close>
                  <Dialog.Close variant="destructive">Archive</Dialog.Close>
                </Dialog.Footer>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
          <Dialog.Footer>
            <Dialog.Close>Close</Dialog.Close>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export const Default: Story = {
  render: () => (
    <Dialog.Root>
      <Dialog.Trigger>Open dialog</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>Invite teammates</Dialog.Title>
            <Dialog.Description>
              Add people to your workspace. You can change their role later.
            </Dialog.Description>
          </Dialog.Header>
          <Dialog.Footer>
            <Dialog.Close>Cancel</Dialog.Close>
            <Button>Send invite</Button>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  ),
};

export const Open: Story = {
  render: () => <OpenDialog />,
};

export const Confirmation: Story = {
  render: () => <ConfirmationDialog />,
};

export const Form: Story = {
  render: () => <FormDialog />,
};

export const LongContent: Story = {
  render: () => <LongContentDialog />,
};

export const Nested: Story = {
  render: () => <NestedDialog />,
};

export const Viewport: Story = {
  render: () => (
    <Dialog.Root defaultOpen>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Viewport>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>Viewport dialog</Dialog.Title>
              <Dialog.Description>
                The viewport owns scrolling and keeps the content centered.
              </Dialog.Description>
            </Dialog.Header>
            <Dialog.Close>Close</Dialog.Close>
          </Dialog.Content>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  ),
};
