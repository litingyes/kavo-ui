import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { OTPField } from './otp-field';
import { Field } from '../field';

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
    <Field.Root disabled={props.disabled}>
      <Field.Label>Verification code</Field.Label>
      <OTPField.Root defaultValue={props.defaultValue} disabled={props.disabled}>
        <OTPField.Input />
      </OTPField.Root>
      <Field.Description>Enter the 6-digit code from your authenticator app.</Field.Description>
    </Field.Root>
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
