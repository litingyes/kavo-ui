import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Checkbox, CheckboxGroup } from './checkbox';

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox.Root,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Checkbox.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

function Row({
  id,
  children,
  ...props
}: { id: string; children: React.ReactNode } & React.ComponentProps<
  typeof Checkbox.Root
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
      <Checkbox.Root id={id} {...props}>
        <Checkbox.Indicator />
      </Checkbox.Root>
      {children}
    </label>
  );
}

export const Default: Story = {
  render: () => <Row id="terms">Accept terms and conditions</Row>,
};

export const Checked: Story = {
  render: () => (
    <Row id="checked" defaultChecked>
      Send me product updates
    </Row>
  ),
};

export const Indeterminate: Story = {
  render: () => (
    <Row id="partial" indeterminate>
      Some permissions selected
    </Row>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Row id="disabled" disabled defaultChecked>
      Unavailable option
    </Row>
  ),
};

export const Group: Story = {
  render: () => (
    <CheckboxGroup
      aria-label="Permissions"
      allValues={['read', 'write', 'admin']}
      defaultValue={['read']}
      style={{ gap: 'var(--kavo-space-2)' }}
    >
      <Row id="read" value="read">
        Read
      </Row>
      <Row id="write" value="write">
        Write
      </Row>
      <Row id="admin" value="admin">
        Admin
      </Row>
      <Row id="all" parent>
        All permissions
      </Row>
    </CheckboxGroup>
  ),
};
