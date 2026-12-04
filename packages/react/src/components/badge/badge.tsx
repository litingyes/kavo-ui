import { Badge as PrimitiveBadge, type BadgeProps as PrimitiveBadgeProps } from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type BadgeProps = PrimitiveBadgeProps;

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { className, ...props },
  ref,
) {
  return <PrimitiveBadge ref={ref} className={cx('kavo-badge', className)} {...props} />;
});

Badge.displayName = 'Badge';
