import {
  FieldsetLegend as PrimitiveFieldsetLegend,
  FieldsetRoot as PrimitiveFieldsetRoot,
  type FieldsetLegendProps as PrimitiveFieldsetLegendProps,
  type FieldsetRootProps as PrimitiveFieldsetRootProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type FieldsetRootProps = PrimitiveFieldsetRootProps;

export const FieldsetRoot = React.forwardRef<HTMLFieldSetElement, FieldsetRootProps>(
  function FieldsetRoot({ className, ...props }, ref) {
    return (
      <PrimitiveFieldsetRoot ref={ref} className={cx('kavo-fieldset', className)} {...props} />
    );
  },
);

FieldsetRoot.displayName = 'Fieldset.Root';

export type FieldsetLegendProps = PrimitiveFieldsetLegendProps;

export const FieldsetLegend = React.forwardRef<HTMLLegendElement, FieldsetLegendProps>(
  function FieldsetLegend({ className, ...props }, ref) {
    return (
      <PrimitiveFieldsetLegend
        ref={ref}
        className={cx('kavo-fieldset-legend', className)}
        {...props}
      />
    );
  },
);

FieldsetLegend.displayName = 'Fieldset.Legend';

export const Fieldset = {
  Root: FieldsetRoot,
  Legend: FieldsetLegend,
};
