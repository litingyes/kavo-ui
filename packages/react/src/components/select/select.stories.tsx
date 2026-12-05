import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Dialog } from '../dialog';
import { Field } from '../field';
import { Select } from './select';

const meta = {
  title: 'Components/Select',
  component: Select.Root,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Select.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Select.Root defaultValue="one" items={[{ value: 'one', label: 'Free' }]}>
      <Select.Trigger aria-label="Plan">
        <Select.Value placeholder="Choose a plan" />
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner>
          <Select.Popup>
            <Select.Item value="one">
              Free
              <Select.ItemIndicator value="one" />
            </Select.Item>
            <Select.Item value="two">
              Pro
              <Select.ItemIndicator value="two" />
            </Select.Item>
            <Select.Item value="three">
              Team
              <Select.ItemIndicator value="three" />
            </Select.Item>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  ),
};

export const Groups: Story = {
  render: () => (
    <Select.Root
      defaultValue="pro"
      items={[
        { value: 'pro', label: 'Pro' },
        { value: 'free', label: 'Free' },
        { value: 'team', label: 'Team' },
      ]}
    >
      <Select.Trigger aria-label="Plan">
        <Select.Value />
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner>
          <Select.Popup>
            <Select.Group>
              <Select.GroupLabel>Personal</Select.GroupLabel>
              <Select.Item value="free">Free</Select.Item>
              <Select.Item value="pro">Pro</Select.Item>
            </Select.Group>
            <Select.Separator />
            <Select.Group>
              <Select.GroupLabel>Teams</Select.GroupLabel>
              <Select.Item value="team">Team</Select.Item>
            </Select.Group>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Select.Root defaultValue="one" disabled items={[{ value: 'one', label: 'Free' }]}>
      <Select.Trigger aria-label="Plan">
        <Select.Value />
      </Select.Trigger>
    </Select.Root>
  ),
};

export const Open: Story = {
  render: () => (
    <Select.Root
      defaultValue="one"
      defaultOpen
      items={[
        { value: 'one', label: 'Free' },
        { value: 'two', label: 'Pro' },
      ]}
    >
      <Select.Trigger aria-label="Plan">
        <Select.Value />
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner>
          <Select.Popup>
            <Select.Item value="one">
              Free
              <Select.ItemIndicator value="one" />
            </Select.Item>
            <Select.Item value="two">
              Pro
              <Select.ItemIndicator value="two" />
            </Select.Item>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  ),
};

export const InDialog: Story = {
  render: () => (
    <Dialog.Root defaultOpen>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Content size="sm">
          <Dialog.Header>
            <Dialog.Title>Filter members</Dialog.Title>
            <Dialog.Description>Choose a role to narrow the list.</Dialog.Description>
          </Dialog.Header>
          <Field.Root name="role" required>
            <Field.Label>Role</Field.Label>
            <Select.Root
              defaultValue="all"
              items={[
                { value: 'all', label: 'All roles' },
                { value: 'admin', label: 'Admin' },
                { value: 'editor', label: 'Editor' },
              ]}
            >
              <Select.Trigger>
                <Select.Value />
                <Select.Icon />
              </Select.Trigger>
              <Select.Portal>
                <Select.Positioner>
                  <Select.Popup>
                    <Select.Item value="all">
                      All roles
                      <Select.ItemIndicator value="all" />
                    </Select.Item>
                    <Select.Item value="admin">
                      Admin
                      <Select.ItemIndicator value="admin" />
                    </Select.Item>
                    <Select.Item value="editor">
                      Editor
                      <Select.ItemIndicator value="editor" />
                    </Select.Item>
                  </Select.Popup>
                </Select.Positioner>
              </Select.Portal>
            </Select.Root>
          </Field.Root>
          <Dialog.Footer>
            <Dialog.Close variant="secondary">Close</Dialog.Close>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  ),
};
