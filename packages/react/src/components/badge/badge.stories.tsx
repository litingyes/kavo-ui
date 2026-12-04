import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Badge } from './badge';

const meta = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

const row: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 'var(--kavo-space-2)',
};

export const Variants: Story = {
  render: () => (
    <div style={row}>
      <Badge>Neutral</Badge>
      <Badge variant="info">Info</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="danger">Danger</Badge>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={row}>
      <Badge size="sm">Small</Badge>
      <Badge>Medium</Badge>
    </div>
  ),
};

export const Dot: Story = {
  render: () => (
    <div style={row}>
      <Badge dot variant="success">
        Operational
      </Badge>
      <Badge dot variant="warning">
        Degraded
      </Badge>
      <Badge dot variant="danger">
        Outage
      </Badge>
    </div>
  ),
};

export const Count: Story = {
  render: () => (
    <div style={row}>
      <Badge variant="info">12</Badge>
      <Badge variant="danger">99+</Badge>
    </div>
  ),
};

export const Long: Story = {
  render: () => <Badge variant="neutral">Waiting for review from the platform team</Badge>,
};
