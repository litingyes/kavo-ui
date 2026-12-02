import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Accordion } from './accordion';

const meta = {
  title: 'Components/Accordion',
  component: Accordion.Root,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Accordion.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

function Panel({ children }: { children: React.ReactNode }): React.ReactElement {
  return (
    <div
      style={{
        padding: 'var(--kavo-space-3)',
        color: 'var(--kavo-color-text-secondary)',
        fontSize: 'var(--kavo-font-size-base)',
        lineHeight: 'var(--kavo-font-line-height-normal)',
      }}
    >
      {children}
    </div>
  );
}

function Items(): React.ReactElement {
  return (
    <>
      <Accordion.Item value="one">
        <Accordion.Header>
          <Accordion.Trigger>What is Kavo?</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>
          <Panel>Kavo is an agent-native design system with executable component knowledge.</Panel>
        </Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="two">
        <Accordion.Header>
          <Accordion.Trigger>How do I start?</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>
          <Panel>
            Inspect the component knowledge, then compose existing parts instead of rebuilding.
          </Panel>
        </Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="three">
        <Accordion.Header>
          <Accordion.Trigger>Can I open several panels?</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>
          <Panel>Pass multiple to allow more than one open item.</Panel>
        </Accordion.Panel>
      </Accordion.Item>
    </>
  );
}

export const Default: Story = {
  render: () => (
    <Accordion.Root defaultValue="one" style={{ width: 'min(28rem, 80vw)' }}>
      <Items />
    </Accordion.Root>
  ),
};

export const Multiple: Story = {
  render: () => (
    <Accordion.Root multiple defaultValue={['one', 'two']} style={{ width: 'min(28rem, 80vw)' }}>
      <Items />
    </Accordion.Root>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Accordion.Root disabled style={{ width: 'min(28rem, 80vw)' }}>
      <Items />
    </Accordion.Root>
  ),
};
