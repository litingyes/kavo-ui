import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Skeleton } from './skeleton';

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

const stack: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--kavo-space-3)',
  inlineSize: '20rem',
};

export const Text: Story = {
  render: () => (
    <output aria-label="Loading profile" style={stack}>
      <Skeleton />
      <Skeleton width="80%" />
      <Skeleton width="60%" />
    </output>
  ),
};

export const Circle: Story = {
  render: () => (
    <output aria-label="Loading avatar" style={stack}>
      <Skeleton variant="circle" />
    </output>
  ),
};

export const Rect: Story = {
  render: () => (
    <output aria-label="Loading chart" style={stack}>
      <Skeleton variant="rect" />
    </output>
  ),
};

export const Lines: Story = {
  render: () => (
    <output aria-label="Loading article" style={stack}>
      <Skeleton width="40%" />
      <Skeleton />
      <Skeleton />
      <Skeleton width="72%" />
    </output>
  ),
};
