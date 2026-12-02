import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Meter } from './meter';

const meta = {
  title: 'Components/Meter',
  component: Meter.Root,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Meter.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { value: 60 },
  render: () => (
    <Meter.Root value={60} low={25} high={75} optimum={60} style={{ width: 'min(24rem, 80vw)' }}>
      <Meter.Label>Storage used</Meter.Label>
      <Meter.Track>
        <Meter.Indicator />
      </Meter.Track>
      <Meter.Value format={(value) => `${value}%`} />
    </Meter.Root>
  ),
};

export const Poor: Story = {
  args: { value: 8 },
  render: () => (
    <Meter.Root value={8} low={25} high={75} optimum={90} style={{ width: 'min(24rem, 80vw)' }}>
      <Meter.Label>Battery health</Meter.Label>
      <Meter.Track>
        <Meter.Indicator />
      </Meter.Track>
      <Meter.Value format={(value) => `${value}%`} />
    </Meter.Root>
  ),
};
