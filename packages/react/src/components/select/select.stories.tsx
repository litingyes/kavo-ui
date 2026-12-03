import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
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
