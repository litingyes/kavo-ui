import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Drawer } from './drawer';

const meta = {
  title: 'Components/Drawer',
  component: Drawer.Root,
  tags: ['autodocs'],
  args: { side: 'right' },
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Drawer.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Drawer.Root side="right">
      <Drawer.Trigger>Open drawer</Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop />
        <Drawer.Viewport>
          <Drawer.Content>
            <Drawer.Handle />
            <Drawer.Title>Settings</Drawer.Title>
            <Drawer.Description>Adjust your workspace preferences.</Drawer.Description>
            <Drawer.Close>Close</Drawer.Close>
          </Drawer.Content>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  ),
};

export const Bottom: Story = {
  render: () => (
    <Drawer.Root side="bottom">
      <Drawer.Trigger>Open bottom drawer</Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop />
        <Drawer.Content>
          <Drawer.Handle />
          <Drawer.Title>Quick actions</Drawer.Title>
          <Drawer.Close>Close</Drawer.Close>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  ),
};

export const Open: Story = {
  render: () => (
    <Drawer.Root side="right" defaultOpen>
      <Drawer.Portal>
        <Drawer.Backdrop />
        <Drawer.Content>
          <Drawer.Title>Settings</Drawer.Title>
          <Drawer.Description>Adjust your workspace preferences.</Drawer.Description>
          <Drawer.Close>Close</Drawer.Close>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  ),
};
