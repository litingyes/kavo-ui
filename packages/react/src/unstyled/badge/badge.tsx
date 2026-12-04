import type { DataAttributes } from '@kavo-ui/core';
import {
  getBadgeDotProps,
  getBadgeRootProps,
  type BadgeSize,
  type BadgeVariant,
} from '@kavo-ui/primitives';
import * as React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, DataAttributes {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { variant = 'neutral', size = 'md', dot = false, children, ...props },
  ref,
) {
  return (
    <span ref={ref} {...getBadgeRootProps({ variant, size })} {...props}>
      {dot ? <span {...getBadgeDotProps()} /> : null}
      {children}
    </span>
  );
});

Badge.displayName = 'Badge';
