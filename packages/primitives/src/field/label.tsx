import type { DataAttributes } from '@kavo-ui/core';
import * as React from 'react';
import { useRequiredFieldContext } from './context';

export interface FieldLabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement>, DataAttributes {}

export const FieldLabel = React.forwardRef<HTMLLabelElement, FieldLabelProps>(function FieldLabel(
  { htmlFor, ...props },
  ref,
) {
  const context = useRequiredFieldContext('Field.Label');

  return (
    <label
      ref={ref}
      id={context.labelId}
      htmlFor={htmlFor ?? context.controlId}
      data-kavo-field-label=""
      data-required={context.required ? '' : undefined}
      {...props}
    />
  );
});

FieldLabel.displayName = 'Field.Label';
