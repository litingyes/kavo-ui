import type { DataAttributes } from '@kavo-ui/core';
import { useStableId } from '@kavo-ui/core';
import * as React from 'react';
import { FieldContext, type FieldContextValue } from './context';

export interface FieldRootProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  /** Base id used to generate the control, label, description and error ids. */
  id?: string;
  controlId?: string;
  invalid?: boolean;
  disabled?: boolean;
  required?: boolean;
  readOnly?: boolean;
}

export const FieldRoot = React.forwardRef<HTMLDivElement, FieldRootProps>(function FieldRoot(
  {
    id,
    controlId,
    invalid = false,
    disabled = false,
    required = false,
    readOnly = false,
    ...props
  },
  ref,
) {
  const baseId = useStableId(id);
  const [hasDescription, setHasDescription] = React.useState(false);
  const [hasError, setHasError] = React.useState(false);

  const value = React.useMemo<FieldContextValue>(
    () => ({
      controlId: controlId ?? `${baseId}-control`,
      labelId: `${baseId}-label`,
      descriptionId: `${baseId}-description`,
      errorId: `${baseId}-error`,
      invalid,
      disabled,
      required,
      readOnly,
      hasDescription,
      hasError,
      setHasDescription,
      setHasError,
    }),
    [baseId, controlId, invalid, disabled, required, readOnly, hasDescription, hasError],
  );

  return (
    <FieldContext.Provider value={value}>
      <div
        ref={ref}
        data-kavo-field=""
        data-invalid={invalid ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
        data-required={required ? '' : undefined}
        data-readonly={readOnly ? '' : undefined}
        {...props}
      />
    </FieldContext.Provider>
  );
});

FieldRoot.displayName = 'Field.Root';
