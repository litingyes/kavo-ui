import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Button } from '../button';
import { Empty } from './empty';

const meta = {
  title: 'Components/Empty',
  component: Empty.Root,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Empty.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

function SearchIcon(): React.ReactElement {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="11" cy="11" r="7" strokeWidth="1.5" />
      <path d="m16.5 16.5 4 4" strokeLinecap="round" strokeWidth="1.5" />
    </svg>
  );
}

export const Default: Story = {
  render: () => (
    <Empty.Root style={{ inlineSize: 'min(100%, 28rem)' }}>
      <Empty.Media>
        <SearchIcon />
      </Empty.Media>
      <Empty.Title>No projects found</Empty.Title>
      <Empty.Description>
        Try a different search, or create a project to get started.
      </Empty.Description>
      <Empty.Actions>
        <Button variant="ghost">Clear search</Button>
        <Button>New project</Button>
      </Empty.Actions>
    </Empty.Root>
  ),
};

export const Announce: Story = {
  render: () => (
    <Empty.Root announce style={{ inlineSize: 'min(100%, 28rem)' }}>
      <Empty.Title level={2}>No members match “designer”</Empty.Title>
      <Empty.Description>Remove the filter to see everyone in the workspace.</Empty.Description>
      <Empty.Actions>
        <Button variant="ghost">Clear filter</Button>
      </Empty.Actions>
    </Empty.Root>
  ),
};

export const Compact: Story = {
  render: () => (
    <Empty.Root style={{ inlineSize: 'min(100%, 20rem)', padding: 'var(--kavo-space-6)' }}>
      <Empty.Title level={4}>Nothing scheduled</Empty.Title>
      <Empty.Description>New runs will appear here.</Empty.Description>
    </Empty.Root>
  ),
};
