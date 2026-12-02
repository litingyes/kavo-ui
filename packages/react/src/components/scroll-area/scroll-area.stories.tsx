import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { ScrollArea } from './scroll-area';

const meta = {
  title: 'Components/ScrollArea',
  component: ScrollArea.Root,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof ScrollArea.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <ScrollArea.Root style={{ height: '12rem', width: 'min(24rem, 80vw)' }}>
      <ScrollArea.Viewport aria-label="Release notes">
        <ScrollArea.Content>
          <div
            style={{ display: 'grid', gap: 'var(--kavo-space-2)', padding: 'var(--kavo-space-3)' }}
          >
            {Array.from({ length: 12 }, (_, index) => (
              <p key={index} style={{ margin: 0 }}>
                Release note {index + 1}: the scroll area renders a custom scrollbar and keeps the
                viewport keyboard scrollable.
              </p>
            ))}
          </div>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="vertical" />
      <ScrollArea.Corner />
    </ScrollArea.Root>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <ScrollArea.Root style={{ height: '8rem', width: 'min(24rem, 80vw)' }}>
      <ScrollArea.Viewport aria-label="Timeline">
        <ScrollArea.Content>
          <div
            style={{
              display: 'flex',
              gap: 'var(--kavo-space-3)',
              padding: 'var(--kavo-space-3)',
              width: 'max-content',
            }}
          >
            {Array.from({ length: 12 }, (_, index) => (
              <div key={index} style={{ width: '6rem' }}>
                Step {index + 1}
              </div>
            ))}
          </div>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="horizontal" />
      <ScrollArea.Corner />
    </ScrollArea.Root>
  ),
};

export const Both: Story = {
  render: () => (
    <ScrollArea.Root style={{ height: '10rem', width: 'min(24rem, 80vw)' }}>
      <ScrollArea.Viewport aria-label="Canvas">
        <ScrollArea.Content>
          <div style={{ height: 500, width: 500, padding: 'var(--kavo-space-3)' }}>
            Scroll both directions.
          </div>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="vertical" />
      <ScrollArea.Scrollbar orientation="horizontal" />
      <ScrollArea.Corner />
    </ScrollArea.Root>
  ),
};
