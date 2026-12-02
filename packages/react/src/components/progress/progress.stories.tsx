import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Progress } from './progress';

const meta = {
  title: 'Components/Progress',
  component: Progress.Root,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Progress.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { value: 40 },
  render: () => (
    <Progress.Root value={40} style={{ width: 'min(24rem, 80vw)' }}>
      <Progress.Label>Uploading files</Progress.Label>
      <Progress.Track>
        <Progress.Indicator />
      </Progress.Track>
      <Progress.Value format={(value) => `${value}%`} />
    </Progress.Root>
  ),
};

export const Complete: Story = {
  args: { value: 100 },
  render: () => (
    <Progress.Root value={100} style={{ width: 'min(24rem, 80vw)' }}>
      <Progress.Label>Upload complete</Progress.Label>
      <Progress.Track>
        <Progress.Indicator />
      </Progress.Track>
    </Progress.Root>
  ),
};

export const Indeterminate: Story = {
  args: { value: null },
  render: () => (
    <Progress.Root value={null} style={{ width: 'min(24rem, 80vw)' }}>
      <Progress.Label>Preparing upload</Progress.Label>
      <Progress.Track>
        <Progress.Indicator />
      </Progress.Track>
    </Progress.Root>
  ),
};
