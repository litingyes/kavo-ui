export interface OTPFieldState {
  value: string;
  length: number;
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  required?: boolean;
}

export interface OTPFieldRootPartProps {
  'data-kavo-otp-field': '';
  'data-length': number;
  'data-disabled'?: '';
  'data-invalid'?: '';
}

export function getOTPFieldRootProps(state: OTPFieldState): OTPFieldRootPartProps {
  return {
    'data-kavo-otp-field': '',
    'data-length': state.length,
    'data-disabled': state.disabled ? '' : undefined,
    'data-invalid': state.invalid ? '' : undefined,
  };
}

export interface OTPFieldInputOptions {
  id?: string;
  name?: string;
  describedBy?: string;
}

export interface OTPFieldInputPartProps {
  type: 'text';
  inputMode: 'numeric';
  autoComplete: 'one-time-code';
  pattern: '[0-9]*';
  maxLength: number;
  spellCheck: false;
  id?: string;
  name?: string;
  'aria-required'?: 'true';
  'aria-invalid'?: 'true';
  'aria-describedby'?: string;
  disabled: boolean;
  readOnly: boolean;
  'data-kavo-otp-field-input': '';
  'data-disabled'?: '';
}

export function getOTPFieldInputProps(
  state: OTPFieldState,
  options: OTPFieldInputOptions = {},
): OTPFieldInputPartProps {
  return {
    type: 'text',
    inputMode: 'numeric',
    autoComplete: 'one-time-code',
    pattern: '[0-9]*',
    maxLength: state.length,
    spellCheck: false,
    id: options.id,
    name: options.name,
    'aria-required': state.required ? 'true' : undefined,
    'aria-invalid': state.invalid ? 'true' : undefined,
    'aria-describedby': options.describedBy,
    disabled: state.disabled ?? false,
    readOnly: state.readOnly ?? false,
    'data-kavo-otp-field-input': '',
    'data-disabled': state.disabled ? '' : undefined,
  };
}

export interface OTPFieldSeparatorPartProps {
  'aria-hidden': true;
  'data-kavo-otp-field-separator': '';
}

export function getOTPFieldSeparatorProps(): OTPFieldSeparatorPartProps {
  return {
    'aria-hidden': true,
    'data-kavo-otp-field-separator': '',
  };
}

export function sanitizeOTPValue(value: string, length: number): string {
  return value.replaceAll(/\D/gu, '').slice(0, length);
}
