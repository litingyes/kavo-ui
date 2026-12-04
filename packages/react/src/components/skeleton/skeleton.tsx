import {
  Skeleton as PrimitiveSkeleton,
  type SkeletonProps as PrimitiveSkeletonProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type SkeletonProps = PrimitiveSkeletonProps;

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(function Skeleton(
  { className, ...props },
  ref,
) {
  return <PrimitiveSkeleton ref={ref} className={cx('kavo-skeleton', className)} {...props} />;
});

Skeleton.displayName = 'Skeleton';
