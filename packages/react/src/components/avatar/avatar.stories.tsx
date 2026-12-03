import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Avatar } from './avatar';
import { avatarImageSrc } from './avatar.fixture';

const meta = {
  title: 'Components/Avatar',
  component: Avatar.Root,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Avatar.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Avatar.Root>
      <Avatar.Image alt="Ada Lovelace" src={avatarImageSrc} />
      <Avatar.Fallback>AL</Avatar.Fallback>
    </Avatar.Root>
  ),
};

export const Fallback: Story = {
  render: () => (
    <Avatar.Root>
      <Avatar.Image alt="Ada Lovelace" src="broken-avatar.png" />
      <Avatar.Fallback>AL</Avatar.Fallback>
    </Avatar.Root>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--kavo-space-3)' }}>
      <Avatar.Root data-size="sm">
        <Avatar.Fallback>AL</Avatar.Fallback>
      </Avatar.Root>
      <Avatar.Root>
        <Avatar.Fallback>AL</Avatar.Fallback>
      </Avatar.Root>
      <Avatar.Root data-size="lg">
        <Avatar.Fallback>AL</Avatar.Fallback>
      </Avatar.Root>
    </div>
  ),
};
