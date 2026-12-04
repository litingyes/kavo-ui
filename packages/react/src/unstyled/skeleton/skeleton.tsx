import type { DataAttributes } from '@kavo-ui/core';
import { getSkeletonProps, type SkeletonVariant } from '@kavo-ui/primitives';
import * as React from 'react';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  variant?: SkeletonVariant;
  width?: number | string;
  height?: number | string;
}

function cssSize(value: number | string | undefined): string | undefined {
  if (value === undefined) return undefined;
  return typeof value === 'number' ? `${value}px` : value;
}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(function Skeleton(
  { variant = 'text', width, height, style, ...props },
  ref,
) {
  const sizeStyle: React.CSSProperties = {};
  const inlineSize = cssSize(width);
  const blockSize = cssSize(height);
  if (inlineSize) sizeStyle.inlineSize = inlineSize;
  if (blockSize) sizeStyle.blockSize = blockSize;

  return (
    <div
      ref={ref}
      {...getSkeletonProps({ variant })}
      {...props}
      style={{ ...sizeStyle, ...style }}
    />
  );
});

Skeleton.displayName = 'Skeleton';
