import type { DataAttributes } from '@kavo-ui/core';
import { getInputProps } from '@kavo-ui/primitives';
import * as React from 'react';
import { useFieldContext } from '../field/context';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement>, DataAttributes {
  invalid?: boolean;
}

function isDev(): boolean {
  return typeof process !== 'undefined' && process.env.NODE_ENV !== 'production';
}

/**
 * Unstyled native input. Inside `<Field.Root>` it inherits the control id,
 * invalid/disabled/required/readOnly state, and `aria-describedby` wiring.
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    invalid,
    id,
    name,
    disabled,
    required,
    readOnly,
    'aria-describedby': ariaDescribedBy,
    ...props
  },
  ref,
) {
  const field = useFieldContext();

  React.useEffect(() => {
    if (isDev() && field && id && id !== field.ids.controlId) {
      console.warn(
        `[kavo] Input id "${id}" does not match Field.Root controlId "${field.ids.controlId}". Pass controlId to Field.Root when overriding the input id.`,
      );
    }
  }, [field, id]);

  return (
    <input
      ref={ref}
      {...getInputProps({
        field,
        id,
        invalid,
        disabled,
        required,
        readOnly,
        ariaDescribedBy,
      })}
      name={name ?? field?.name}
      {...props}
    />
  );
});

Input.displayName = 'Input';
