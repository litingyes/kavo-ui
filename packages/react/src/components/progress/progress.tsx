import {
  ProgressIndicator as PrimitiveProgressIndicator,
  ProgressLabel as PrimitiveProgressLabel,
  ProgressRoot as PrimitiveProgressRoot,
  ProgressTrack as PrimitiveProgressTrack,
  ProgressValue as PrimitiveProgressValue,
  type ProgressIndicatorProps as PrimitiveProgressIndicatorProps,
  type ProgressLabelProps as PrimitiveProgressLabelProps,
  type ProgressRootProps as PrimitiveProgressRootProps,
  type ProgressTrackProps as PrimitiveProgressTrackProps,
  type ProgressValueProps as PrimitiveProgressValueProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type ProgressRootProps = PrimitiveProgressRootProps;

export const ProgressRoot = React.forwardRef<HTMLDivElement, ProgressRootProps>(
  function ProgressRoot({ className, ...props }, ref) {
    return (
      <PrimitiveProgressRoot ref={ref} className={cx('kavo-progress', className)} {...props} />
    );
  },
);

ProgressRoot.displayName = 'Progress.Root';

export type ProgressLabelProps = PrimitiveProgressLabelProps;

export const ProgressLabel = React.forwardRef<HTMLSpanElement, ProgressLabelProps>(
  function ProgressLabel({ className, ...props }, ref) {
    return (
      <PrimitiveProgressLabel
        ref={ref}
        className={cx('kavo-progress-label', className)}
        {...props}
      />
    );
  },
);

ProgressLabel.displayName = 'Progress.Label';

export type ProgressTrackProps = PrimitiveProgressTrackProps;

export const ProgressTrack = React.forwardRef<HTMLDivElement, ProgressTrackProps>(
  function ProgressTrack({ className, ...props }, ref) {
    return (
      <PrimitiveProgressTrack
        ref={ref}
        className={cx('kavo-progress-track', className)}
        {...props}
      />
    );
  },
);

ProgressTrack.displayName = 'Progress.Track';

export type ProgressIndicatorProps = PrimitiveProgressIndicatorProps;

export const ProgressIndicator = React.forwardRef<HTMLDivElement, ProgressIndicatorProps>(
  function ProgressIndicator({ className, ...props }, ref) {
    return (
      <PrimitiveProgressIndicator
        ref={ref}
        className={cx('kavo-progress-indicator', className)}
        {...props}
      />
    );
  },
);

ProgressIndicator.displayName = 'Progress.Indicator';

export type ProgressValueProps = PrimitiveProgressValueProps;

export const ProgressValue = React.forwardRef<HTMLSpanElement, ProgressValueProps>(
  function ProgressValue({ className, ...props }, ref) {
    return (
      <PrimitiveProgressValue
        ref={ref}
        className={cx('kavo-progress-value', className)}
        {...props}
      />
    );
  },
);

ProgressValue.displayName = 'Progress.Value';

export const Progress = {
  Root: ProgressRoot,
  Label: ProgressLabel,
  Track: ProgressTrack,
  Indicator: ProgressIndicator,
  Value: ProgressValue,
};
