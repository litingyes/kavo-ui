import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { OTPField } from './otp-field';

const meta = {
  title: 'Components/OTPField',
  component: OTPField.Root,
  tags: ['autodocs'],
  args: { length: 6 },
  parameters: { layout: 'centered' },
} satisfies Meta<typeof OTPField.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

function OTPExample(props: { defaultValue?: string; disabled?: boolean }): React.ReactElement {
  return (
    <OTPField.Root defaultValue={props.defaultValue} disabled={props.disabled}>
      <OTPField.Input aria-label="Verification code" />
    </OTPField.Root>
  );
}

export const Default: Story = {
  render: () => <OTPExample />,
};

export const Filled: Story = {
  render: () => <OTPExample defaultValue="123456" />,
};

export const Disabled: Story = {
  render: () => <OTPExample defaultValue="123456" disabled />,
};
