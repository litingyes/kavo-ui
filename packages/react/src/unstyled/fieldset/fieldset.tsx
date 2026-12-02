import type { DataAttributes } from '@kavo-ui/core';
import { getFieldsetLegendProps, getFieldsetRootProps } from '@kavo-ui/primitives';
import * as React from 'react';

export interface FieldsetRootProps
  extends React.FieldsetHTMLAttributes<HTMLFieldSetElement>, DataAttributes {
  invalid?: boolean;
}

export const FieldsetRoot = React.forwardRef<HTMLFieldSetElement, FieldsetRootProps>(
  function FieldsetRoot({ disabled = false, invalid = false, ...props }, ref) {
    return (
      <fieldset
        ref={ref}
        {...getFieldsetRootProps({ disabled, invalid })}
        disabled={disabled || undefined}
        {...props}
      />
    );
  },
);

FieldsetRoot.displayName = 'Fieldset.Root';

export interface FieldsetLegendProps
  extends React.HTMLAttributes<HTMLLegendElement>, DataAttributes {}

export const FieldsetLegend = React.forwardRef<HTMLLegendElement, FieldsetLegendProps>(
  function FieldsetLegend(props, ref) {
    return <legend ref={ref} {...getFieldsetLegendProps()} {...props} />;
  },
);

FieldsetLegend.displayName = 'Fieldset.Legend';

export const Fieldset = {
  Root: FieldsetRoot,
  Legend: FieldsetLegend,
};
