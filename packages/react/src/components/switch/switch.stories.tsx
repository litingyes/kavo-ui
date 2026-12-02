import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Switch } from './switch';

const meta = {
  title: 'Components/Switch',
  component: Switch.Root,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Switch.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

function Row({
  id,
  children,
  ...props
}: { id: string; children: React.ReactNode } & React.ComponentProps<
  typeof Switch.Root
>): React.ReactElement {
  return (
    <label
      htmlFor={id}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 'var(--kavo-space-2)',
        color: 'var(--kavo-color-text-primary)',
        fontSize: 'var(--kavo-font-size-base)',
      }}
    >
      <Switch.Root id={id} {...props}>
        <Switch.Thumb />
      </Switch.Root>
      {children}
    </label>
  );
}

export const Default: Story = {
  render: () => <Row id="wifi">Wi-Fi</Row>,
};

export const Checked: Story = {
  render: () => (
    <Row id="updates" defaultChecked>
      Product updates
    </Row>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Row id="locked" disabled defaultChecked>
      Locked setting
    </Row>
  ),
};
