import type { DataAttributes } from '@kavo-ui/core';
import { useFieldContext } from '../field/context';
import * as React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement>, DataAttributes {
  invalid?: boolean;
}

function isDev(): boolean {
  return typeof process !== 'undefined' && process.env.NODE_ENV !== 'production';
}

/**
 * Unstyled native input. Inside <Field.Root> it inherits the control id,
 * invalid/disabled/required/readOnly state, and aria-describedby wiring.
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { invalid, id, disabled, required, readOnly, 'aria-describedby': ariaDescribedBy, ...props },
  ref,
) {
  const field = useFieldContext();
  const resolvedId = id ?? field?.controlId;
  const resolvedInvalid = invalid ?? field?.invalid ?? false;
  const resolvedDisabled = disabled ?? field?.disabled ?? false;
  const resolvedRequired = required ?? field?.required ?? false;
  const resolvedReadOnly = readOnly ?? field?.readOnly ?? false;

  const describedBy =
    [
      ariaDescribedBy,
      field?.hasDescription ? field.descriptionId : null,
      field?.hasError ? field.errorId : null,
    ]
      .filter((value): value is string => Boolean(value))
      .join(' ') || undefined;

  React.useEffect(() => {
    if (isDev() && field && id && id !== field.controlId) {
      console.warn(
        `[kavo] Input id "${id}" does not match Field.Root controlId "${field.controlId}". Pass controlId to Field.Root when overriding the input id.`,
      );
    }
  }, [field, id]);

  return (
    <input
      ref={ref}
      id={resolvedId}
      disabled={resolvedDisabled}
      required={resolvedRequired}
      readOnly={resolvedReadOnly}
      aria-invalid={resolvedInvalid || undefined}
      aria-describedby={describedBy}
      data-kavo-input=""
      data-invalid={resolvedInvalid ? '' : undefined}
      data-disabled={resolvedDisabled ? '' : undefined}
      data-readonly={resolvedReadOnly ? '' : undefined}
      {...props}
    />
  );
});

Input.displayName = 'Input';
