import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Field } from '../field';
import { OTPField } from './otp-field';

function Fixture(props: {
  defaultValue?: string;
  length?: number;
  disabled?: boolean;
  onComplete?: (value: string) => void;
  onValueChange?: (value: string) => void;
}): React.ReactElement {
  return (
    <OTPField.Root
      defaultValue={props.defaultValue}
      length={props.length ?? 6}
      disabled={props.disabled}
      onComplete={props.onComplete}
      onValueChange={props.onValueChange}
    >
      <OTPField.Input aria-label="Verification code" />
    </OTPField.Root>
  );
}

describe('OTPField', () => {
  it('otp-field.input: is a numeric one-time-code field with maxLength', () => {
    render(<Fixture />);
    const input = screen.getByRole('textbox', { name: 'Verification code' });
    expect(input).toHaveAttribute('inputmode', 'numeric');
    expect(input).toHaveAttribute('autocomplete', 'one-time-code');
    expect(input).toHaveAttribute('maxlength', '6');
    expect(input).toHaveAttribute('pattern', '[0-9]*');
  });

  it('otp-field.sanitize: strips non-digits while typing', async () => {
    const onValueChange = vi.fn<(value: string) => void>();
    render(<Fixture onValueChange={onValueChange} />);
    const input = screen.getByRole('textbox', { name: 'Verification code' });

    await userEvent.type(input, '1a2b3');
    expect(input).toHaveValue('123');
    expect(onValueChange).toHaveBeenLastCalledWith('123');
  });

  it('otp-field.complete: fires once when the code is full', async () => {
    const onComplete = vi.fn<(value: string) => void>();
    render(<Fixture onComplete={onComplete} />);
    const input = screen.getByRole('textbox', { name: 'Verification code' });

    await userEvent.type(input, '123456');
    expect(onComplete).toHaveBeenCalledWith('123456');
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('otp-field.controlled: reports changes without owning the value', async () => {
    const onValueChange = vi.fn<(value: string) => void>();
    render(
      <OTPField.Root value="123" onValueChange={onValueChange}>
        <OTPField.Input aria-label="Verification code" />
      </OTPField.Root>,
    );
    const input = screen.getByRole('textbox', { name: 'Verification code' });
    await userEvent.type(input, '4');
    expect(onValueChange).toHaveBeenLastCalledWith('1234');
    expect(input).toHaveValue('123');
  });

  it('otp-field.disabled: disables the input', () => {
    render(<Fixture disabled />);
    expect(screen.getByRole('textbox', { name: 'Verification code' })).toBeDisabled();
  });

  it('otp-field.separator: is decorative', () => {
    render(
      <OTPField.Root>
        <OTPField.Input aria-label="Code" />
        <OTPField.Separator />
      </OTPField.Root>,
    );
    expect(document.querySelector('[data-kavo-otp-field-separator]')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });

  it('otp-field.field: inherits the field name', () => {
    render(
      <Field.Root name="code">
        <Field.Label>Verification code</Field.Label>
        <OTPField.Root>
          <OTPField.Input />
        </OTPField.Root>
      </Field.Root>,
    );
    expect(screen.getByRole('textbox', { name: 'Verification code' })).toHaveAttribute(
      'name',
      'code',
    );
  });
});
