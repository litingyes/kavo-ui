import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Collapsible } from './collapsible';

const meta = {
  title: 'Components/Collapsible',
  component: Collapsible.Root,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Collapsible.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

function PanelContent(): React.ReactElement {
  return (
    <div
      style={{
        padding: 'var(--kavo-space-3)',
        color: 'var(--kavo-color-text-secondary)',
        fontSize: 'var(--kavo-font-size-base)',
        lineHeight: 'var(--kavo-font-line-height-normal)',
      }}
    >
      Collapsible content stays in the document when requested and animates with the panel state.
    </div>
  );
}

export const Default: Story = {
  render: () => (
    <Collapsible.Root style={{ width: 'min(24rem, 80vw)' }}>
      <Collapsible.Trigger>Details</Collapsible.Trigger>
      <Collapsible.Panel>
        <PanelContent />
      </Collapsible.Panel>
    </Collapsible.Root>
  ),
};

export const Open: Story = {
  render: () => (
    <Collapsible.Root defaultOpen style={{ width: 'min(24rem, 80vw)' }}>
      <Collapsible.Trigger>Details</Collapsible.Trigger>
      <Collapsible.Panel>
        <PanelContent />
      </Collapsible.Panel>
    </Collapsible.Root>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Collapsible.Root disabled style={{ width: 'min(24rem, 80vw)' }}>
      <Collapsible.Trigger>Details</Collapsible.Trigger>
      <Collapsible.Panel>
        <PanelContent />
      </Collapsible.Panel>
    </Collapsible.Root>
  ),
};
