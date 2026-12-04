import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Button } from '../button';
import { Card } from './card';
import { cardMediaSrc } from './card.fixture';

const meta = {
  title: 'Components/Card',
  component: Card.Root,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Card.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

const cardStyle: React.CSSProperties = { width: 'min(100%, 22.5rem)' };

export const Default: Story = {
  render: () => (
    <Card.Root style={cardStyle}>
      <Card.Header>
        <Card.Title>Deploy preview</Card.Title>
        <Card.Description>Every push to main creates a preview environment.</Card.Description>
      </Card.Header>
      <Card.Content>
        <p style={{ margin: 0, color: 'var(--kavo-color-text-secondary)' }}>
          Previews are deleted after seven days of inactivity.
        </p>
      </Card.Content>
      <Card.Footer>
        <Button variant="ghost">Configure</Button>
        <Button>Deploy now</Button>
      </Card.Footer>
    </Card.Root>
  ),
};

export const WithMedia: Story = {
  render: () => (
    <Card.Root style={cardStyle} padding="none">
      <Card.Media>
        <img alt="Abstract cobalt gradient" src={cardMediaSrc} style={{ aspectRatio: '16 / 9' }} />
      </Card.Media>
      <div style={{ padding: 'var(--kavo-card-padding-md)' }}>
        <Card.Header>
          <Card.Title level={2}>Project Atlas</Card.Title>
          <Card.Description>Updated 12 minutes ago by Ada.</Card.Description>
        </Card.Header>
      </div>
    </Card.Root>
  ),
};

export const Elevated: Story = {
  render: () => (
    <Card.Root variant="elevated" style={cardStyle}>
      <Card.Header>
        <Card.Title>Usage this month</Card.Title>
        <Card.Description>Your workspace is within the current plan.</Card.Description>
      </Card.Header>
      <Card.Content>
        <p style={{ margin: 0 }}>64% of 500,000 events</p>
      </Card.Content>
    </Card.Root>
  ),
};

export const Ghost: Story = {
  render: () => (
    <Card.Root variant="ghost" style={cardStyle}>
      <Card.Header>
        <Card.Title>Invite teammates</Card.Title>
        <Card.Description>Share the workspace with people who need access.</Card.Description>
      </Card.Header>
      <Card.Footer>
        <Button size="sm">Invite</Button>
      </Card.Footer>
    </Card.Root>
  ),
};

export const Compact: Story = {
  render: () => (
    <Card.Root padding="sm" style={cardStyle}>
      <Card.Header>
        <Card.Title level={4}>API key</Card.Title>
        <Card.Description>Last used two days ago.</Card.Description>
      </Card.Header>
    </Card.Root>
  ),
};
