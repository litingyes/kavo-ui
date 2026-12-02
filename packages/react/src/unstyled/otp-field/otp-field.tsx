import type { DataAttributes } from '@kavo-ui/core';
import {
  getFieldDescribedBy,
  getOTPFieldInputProps,
  getOTPFieldRootProps,
  getOTPFieldSeparatorProps,
  sanitizeOTPValue,
  type OTPFieldState,
} from '@kavo-ui/primitives';
import * as React from 'react';
import { useFieldContext } from '../field/context';
import { OTPFieldContext, useOTPFieldContext, type OTPFieldContextValue } from './context';

export interface OTPFieldRootProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'>, DataAttributes {
  value?: string;
  defaultValue?: string;
  length?: number;
  onValueChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  invalid?: boolean;
}

export const OTPFieldRoot = React.forwardRef<HTMLDivElement, OTPFieldRootProps>(
  function OTPFieldRoot(
    {
      value,
      defaultValue = '',
      length = 6,
      onValueChange,
      onComplete,
      disabled = false,
      readOnly = false,
      required = false,
      invalid = false,
      ...props
    },
    ref,
  ) {
    const field = useFieldContext();
    const [uncontrolled, setUncontrolled] = React.useState(() =>
      sanitizeOTPValue(defaultValue, length),
    );
    const currentValue = sanitizeOTPValue(value ?? uncontrolled, length);
    const completedRef = React.useRef(false);

    const setValue = React.useCallback(
      (next: string) => {
        const sanitized = sanitizeOTPValue(next, length);
        if (value === undefined) setUncontrolled(sanitized);
        onValueChange?.(sanitized);
        if (sanitized.length === length) {
          if (!completedRef.current) {
            completedRef.current = true;
            onComplete?.(sanitized);
          }
        } else {
          completedRef.current = false;
        }
      },
      [value, length, onValueChange, onComplete],
    );

    const state = React.useMemo<OTPFieldState>(
      () => ({
        value: currentValue,
        length,
        disabled: Boolean(disabled || field?.disabled),
        readOnly: Boolean(readOnly || field?.readOnly),
        invalid: Boolean(invalid || field?.invalid),
        required: Boolean(required || field?.required),
      }),
      [currentValue, length, disabled, readOnly, invalid, required, field],
    );

    const context = React.useMemo<OTPFieldContextValue>(
      () => ({ state, setValue }),
      [state, setValue],
    );

    return (
      <OTPFieldContext.Provider value={context}>
        <div ref={ref} {...getOTPFieldRootProps(state)} {...props} />
      </OTPFieldContext.Provider>
    );
  },
);

OTPFieldRoot.displayName = 'OTPField.Root';

export interface OTPFieldInputProps
  extends
    Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue'>,
    DataAttributes {
  name?: string;
}

export const OTPFieldInput = React.forwardRef<HTMLInputElement, OTPFieldInputProps>(
  function OTPFieldInput({ name, onChange, ...props }, ref) {
    const field = useFieldContext();
    const { state, setValue } = useOTPFieldContext('OTPField.Input');

    return (
      <input
        ref={ref}
        {...getOTPFieldInputProps(state, {
          id: props.id ?? field?.ids.controlId,
          name: name ?? field?.name,
          describedBy: getFieldDescribedBy(field),
        })}
        value={state.value}
        onChange={(event) => {
          onChange?.(event);
          setValue(event.currentTarget.value);
        }}
        {...props}
      />
    );
  },
);

OTPFieldInput.displayName = 'OTPField.Input';

export interface OTPFieldSeparatorProps
  extends React.HTMLAttributes<HTMLSpanElement>, DataAttributes {}

export const OTPFieldSeparator = React.forwardRef<HTMLSpanElement, OTPFieldSeparatorProps>(
  function OTPFieldSeparator(props, ref) {
    return <span ref={ref} {...getOTPFieldSeparatorProps()} {...props} />;
  },
);

OTPFieldSeparator.displayName = 'OTPField.Separator';

export const OTPField = {
  Root: OTPFieldRoot,
  Input: OTPFieldInput,
  Separator: OTPFieldSeparator,
};
