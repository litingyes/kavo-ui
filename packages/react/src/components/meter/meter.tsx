import {
  MeterIndicator as PrimitiveMeterIndicator,
  MeterLabel as PrimitiveMeterLabel,
  MeterRoot as PrimitiveMeterRoot,
  MeterTrack as PrimitiveMeterTrack,
  MeterValue as PrimitiveMeterValue,
  type MeterIndicatorProps as PrimitiveMeterIndicatorProps,
  type MeterLabelProps as PrimitiveMeterLabelProps,
  type MeterRootProps as PrimitiveMeterRootProps,
  type MeterTrackProps as PrimitiveMeterTrackProps,
  type MeterValueProps as PrimitiveMeterValueProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type MeterRootProps = PrimitiveMeterRootProps;

export const MeterRoot = React.forwardRef<HTMLDivElement, MeterRootProps>(function MeterRoot(
  { className, ...props },
  ref,
) {
  return <PrimitiveMeterRoot ref={ref} className={cx('kavo-meter', className)} {...props} />;
});

MeterRoot.displayName = 'Meter.Root';

export type MeterLabelProps = PrimitiveMeterLabelProps;

export const MeterLabel = React.forwardRef<HTMLSpanElement, MeterLabelProps>(function MeterLabel(
  { className, ...props },
  ref,
) {
  return <PrimitiveMeterLabel ref={ref} className={cx('kavo-meter-label', className)} {...props} />;
});

MeterLabel.displayName = 'Meter.Label';

export type MeterTrackProps = PrimitiveMeterTrackProps;

export const MeterTrack = React.forwardRef<HTMLDivElement, MeterTrackProps>(function MeterTrack(
  { className, ...props },
  ref,
) {
  return <PrimitiveMeterTrack ref={ref} className={cx('kavo-meter-track', className)} {...props} />;
});

MeterTrack.displayName = 'Meter.Track';

export type MeterIndicatorProps = PrimitiveMeterIndicatorProps;

export const MeterIndicator = React.forwardRef<HTMLDivElement, MeterIndicatorProps>(
  function MeterIndicator({ className, ...props }, ref) {
    return (
      <PrimitiveMeterIndicator
        ref={ref}
        className={cx('kavo-meter-indicator', className)}
        {...props}
      />
    );
  },
);

MeterIndicator.displayName = 'Meter.Indicator';

export type MeterValueProps = PrimitiveMeterValueProps;

export const MeterValue = React.forwardRef<HTMLSpanElement, MeterValueProps>(function MeterValue(
  { className, ...props },
  ref,
) {
  return <PrimitiveMeterValue ref={ref} className={cx('kavo-meter-value', className)} {...props} />;
});

MeterValue.displayName = 'Meter.Value';

export const Meter = {
  Root: MeterRoot,
  Label: MeterLabel,
  Track: MeterTrack,
  Indicator: MeterIndicator,
  Value: MeterValue,
};
