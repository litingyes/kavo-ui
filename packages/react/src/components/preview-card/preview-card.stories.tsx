import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { PreviewCard } from './preview-card';

const meta = {
  title: 'Components/PreviewCard',
  component: PreviewCard.Root,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof PreviewCard.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <p style={{ maxWidth: '28rem', lineHeight: 1.6 }}>
      Read the profile of{' '}
      <PreviewCard.Root>
        <PreviewCard.Trigger>Ada Lovelace</PreviewCard.Trigger>
        <PreviewCard.Portal>
          <PreviewCard.Positioner>
            <PreviewCard.Popup>
              <PreviewCard.Title>Ada Lovelace</PreviewCard.Title>
              <PreviewCard.Description>
                Mathematician and writer, known for the first published algorithm.
              </PreviewCard.Description>
            </PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>{' '}
      and her work on the Analytical Engine.
    </p>
  ),
};

export const WithArrow: Story = {
  render: () => (
    <PreviewCard.Root>
      <PreviewCard.Trigger>Kavo UI</PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner>
          <PreviewCard.Popup>
            <PreviewCard.Arrow />
            <PreviewCard.Title>Kavo UI</PreviewCard.Title>
            <PreviewCard.Description>An agent-native design system.</PreviewCard.Description>
          </PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  ),
};

export const Open: Story = {
  render: () => (
    <PreviewCard.Root defaultOpen>
      <PreviewCard.Trigger>Ada Lovelace</PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner>
          <PreviewCard.Popup aria-label="Ada Lovelace profile">
            <PreviewCard.Title>Ada Lovelace</PreviewCard.Title>
            <PreviewCard.Description>
              Mathematician and writer, known for the first published algorithm.
            </PreviewCard.Description>
          </PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  ),
};
