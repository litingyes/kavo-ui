import {
  CheckboxGroup as PrimitiveCheckboxGroup,
  CheckboxIndicator as PrimitiveCheckboxIndicator,
  CheckboxRoot as PrimitiveCheckboxRoot,
  type CheckboxGroupProps as PrimitiveCheckboxGroupProps,
  type CheckboxIndicatorProps as PrimitiveCheckboxIndicatorProps,
  type CheckboxRootProps as PrimitiveCheckboxRootProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type CheckboxGroupProps = PrimitiveCheckboxGroupProps;

export const CheckboxGroup = React.forwardRef<HTMLDivElement, CheckboxGroupProps>(
  function CheckboxGroup({ className, ...props }, ref) {
    return (
      <PrimitiveCheckboxGroup
        ref={ref}
        className={cx('kavo-checkbox-group', className)}
        {...props}
      />
    );
  },
);

CheckboxGroup.displayName = 'CheckboxGroup';

export type CheckboxRootProps = PrimitiveCheckboxRootProps;

export const CheckboxRoot = React.forwardRef<HTMLSpanElement, CheckboxRootProps>(
  function CheckboxRoot({ className, ...props }, ref) {
    return (
      <PrimitiveCheckboxRoot ref={ref} className={cx('kavo-checkbox', className)} {...props} />
    );
  },
);

CheckboxRoot.displayName = 'Checkbox.Root';

export type CheckboxIndicatorProps = PrimitiveCheckboxIndicatorProps;

export const CheckboxIndicator = React.forwardRef<HTMLSpanElement, CheckboxIndicatorProps>(
  function CheckboxIndicator({ className, ...props }, ref) {
    return (
      <PrimitiveCheckboxIndicator
        ref={ref}
        className={cx('kavo-checkbox-indicator', className)}
        {...props}
      />
    );
  },
);

CheckboxIndicator.displayName = 'Checkbox.Indicator';

export const Checkbox = {
  Root: CheckboxRoot,
  Indicator: CheckboxIndicator,
};
