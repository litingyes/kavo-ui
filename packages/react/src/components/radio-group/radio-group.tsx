import {
  RadioGroup as PrimitiveRadioGroup,
  RadioIndicator as PrimitiveRadioIndicator,
  RadioRoot as PrimitiveRadioRoot,
  type RadioGroupProps as PrimitiveRadioGroupProps,
  type RadioIndicatorProps as PrimitiveRadioIndicatorProps,
  type RadioRootProps as PrimitiveRadioRootProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type RadioGroupProps = PrimitiveRadioGroupProps;

export const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(function RadioGroup(
  { className, ...props },
  ref,
) {
  return <PrimitiveRadioGroup ref={ref} className={cx('kavo-radio-group', className)} {...props} />;
});

RadioGroup.displayName = 'RadioGroup';

export type RadioRootProps = PrimitiveRadioRootProps;

export const RadioRoot = React.forwardRef<HTMLSpanElement, RadioRootProps>(function RadioRoot(
  { className, ...props },
  ref,
) {
  return <PrimitiveRadioRoot ref={ref} className={cx('kavo-radio', className)} {...props} />;
});

RadioRoot.displayName = 'Radio.Root';

export type RadioIndicatorProps = PrimitiveRadioIndicatorProps;

export const RadioIndicator = React.forwardRef<HTMLSpanElement, RadioIndicatorProps>(
  function RadioIndicator({ className, ...props }, ref) {
    return (
      <PrimitiveRadioIndicator
        ref={ref}
        className={cx('kavo-radio-indicator', className)}
        {...props}
      />
    );
  },
);

RadioIndicator.displayName = 'Radio.Indicator';

export const Radio = {
  Root: RadioRoot,
  Indicator: RadioIndicator,
};
