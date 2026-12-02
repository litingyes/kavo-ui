import {
  Toggle as PrimitiveToggle,
  ToggleGroup as PrimitiveToggleGroup,
  type ToggleGroupProps as PrimitiveToggleGroupProps,
  type ToggleProps as PrimitiveToggleProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type ToggleGroupProps = PrimitiveToggleGroupProps;

export const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(function ToggleGroup(
  { className, ...props },
  ref,
) {
  return (
    <PrimitiveToggleGroup ref={ref} className={cx('kavo-toggle-group', className)} {...props} />
  );
});

ToggleGroup.displayName = 'ToggleGroup';

export type ToggleProps = PrimitiveToggleProps;

export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(function Toggle(
  { className, ...props },
  ref,
) {
  return <PrimitiveToggle ref={ref} className={cx('kavo-toggle', className)} {...props} />;
});

Toggle.displayName = 'Toggle';
