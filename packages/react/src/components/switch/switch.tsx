import {
  SwitchRoot as PrimitiveSwitchRoot,
  SwitchThumb as PrimitiveSwitchThumb,
  type SwitchRootProps as PrimitiveSwitchRootProps,
  type SwitchThumbProps as PrimitiveSwitchThumbProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type SwitchRootProps = PrimitiveSwitchRootProps;

export const SwitchRoot = React.forwardRef<HTMLSpanElement, SwitchRootProps>(function SwitchRoot(
  { className, ...props },
  ref,
) {
  return <PrimitiveSwitchRoot ref={ref} className={cx('kavo-switch', className)} {...props} />;
});

SwitchRoot.displayName = 'Switch.Root';

export type SwitchThumbProps = PrimitiveSwitchThumbProps;

export const SwitchThumb = React.forwardRef<HTMLSpanElement, SwitchThumbProps>(function SwitchThumb(
  { className, ...props },
  ref,
) {
  return (
    <PrimitiveSwitchThumb ref={ref} className={cx('kavo-switch-thumb', className)} {...props} />
  );
});

SwitchThumb.displayName = 'Switch.Thumb';

export const Switch = {
  Root: SwitchRoot,
  Thumb: SwitchThumb,
};
