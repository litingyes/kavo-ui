import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Separator } from './separator';

const meta = {
  title: 'Components/Separator',
  component: Separator,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  render: () => (
    <div style={{ width: '20rem', display: 'grid', gap: 'var(--kavo-space-3)' }}>
      <span>Above</span>
      <Separator />
      <span>Below</span>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--kavo-space-3)' }}>
      <span>Left</span>
      <Separator orientation="vertical" />
      <span>Right</span>
    </div>
  ),
};

export const Decorative: Story = {
  render: () => (
    <div style={{ width: '20rem' }}>
      <Separator decorative />
    </div>
  ),
};
