import { describe, expect, it } from 'vitest';
import { getOTPFieldInputProps, getOTPFieldSeparatorProps, sanitizeOTPValue } from './contract';

describe('otp-field contract', () => {
  it('otp-field.sanitize: keeps digits and enforces the length', () => {
    expect(sanitizeOTPValue('12a34-56', 6)).toBe('123456');
    expect(sanitizeOTPValue('1234567', 6)).toBe('123456');
  });

  it('otp-field.input: configures a numeric one-time-code input', () => {
    const props = getOTPFieldInputProps(
      { value: '', length: 6, required: true },
      { name: 'code', describedBy: 'hint' },
    );
    expect(props.inputMode).toBe('numeric');
    expect(props.autoComplete).toBe('one-time-code');
    expect(props.maxLength).toBe(6);
    expect(props.pattern).toBe('[0-9]*');
    expect(props.name).toBe('code');
    expect(props['aria-required']).toBe('true');
    expect(props['aria-describedby']).toBe('hint');
  });

  it('otp-field.separator: is decorative', () => {
    expect(getOTPFieldSeparatorProps()).toStrictEqual({
      'aria-hidden': true,
      'data-kavo-otp-field-separator': '',
    });
  });
});
