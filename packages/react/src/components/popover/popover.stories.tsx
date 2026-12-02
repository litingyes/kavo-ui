import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Popover } from './popover';

const meta = {
  title: 'Components/Popover',
  component: Popover.Root,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Popover.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Popover.Root>
      <Popover.Trigger>Filters</Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner>
          <Popover.Popup>
            <Popover.Title>Filter results</Popover.Title>
            <Popover.Description>Choose a status to narrow the list.</Popover.Description>
            <Popover.Close>Close</Popover.Close>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  ),
};

export const WithArrow: Story = {
  render: () => (
    <Popover.Root>
      <Popover.Trigger>Details</Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner placement="top">
          <Popover.Popup>
            <Popover.Arrow />
            <Popover.Title>About this project</Popover.Title>
            <Popover.Description>A popover with a decorative arrow.</Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  ),
};

export const Open: Story = {
  render: () => (
    <Popover.Root defaultOpen>
      <Popover.Trigger>Filters</Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner>
          <Popover.Popup aria-label="Open filters">
            <Popover.Title>Filter results</Popover.Title>
            <Popover.Description>Choose a status to narrow the list.</Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  ),
};
