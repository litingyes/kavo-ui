import {
  Separator as PrimitiveSeparator,
  type SeparatorProps as PrimitiveSeparatorProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type SeparatorProps = PrimitiveSeparatorProps;

export const Separator = React.forwardRef<HTMLElement, SeparatorProps>(function Separator(
  { className, ...props },
  ref,
) {
  return <PrimitiveSeparator ref={ref} className={cx('kavo-separator', className)} {...props} />;
});

Separator.displayName = 'Separator';
