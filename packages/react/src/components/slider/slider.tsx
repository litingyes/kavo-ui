import {
  SliderControl as PrimitiveSliderControl,
  SliderIndicator as PrimitiveSliderIndicator,
  SliderLabel as PrimitiveSliderLabel,
  SliderRoot as PrimitiveSliderRoot,
  SliderThumb as PrimitiveSliderThumb,
  SliderTrack as PrimitiveSliderTrack,
  SliderValue as PrimitiveSliderValue,
  type SliderControlProps as PrimitiveSliderControlProps,
  type SliderIndicatorProps as PrimitiveSliderIndicatorProps,
  type SliderLabelProps as PrimitiveSliderLabelProps,
  type SliderRootProps as PrimitiveSliderRootProps,
  type SliderThumbProps as PrimitiveSliderThumbProps,
  type SliderTrackProps as PrimitiveSliderTrackProps,
  type SliderValueProps as PrimitiveSliderValueProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type SliderRootProps = PrimitiveSliderRootProps;

export const SliderRoot = React.forwardRef<HTMLDivElement, SliderRootProps>(function SliderRoot(
  { className, ...props },
  ref,
) {
  return <PrimitiveSliderRoot ref={ref} className={cx('kavo-slider', className)} {...props} />;
});

SliderRoot.displayName = 'Slider.Root';

export type SliderLabelProps = PrimitiveSliderLabelProps;

export const SliderLabel = React.forwardRef<HTMLSpanElement, SliderLabelProps>(function SliderLabel(
  { className, ...props },
  ref,
) {
  return (
    <PrimitiveSliderLabel ref={ref} className={cx('kavo-slider-label', className)} {...props} />
  );
});

SliderLabel.displayName = 'Slider.Label';

export type SliderControlProps = PrimitiveSliderControlProps;

export const SliderControl = React.forwardRef<HTMLDivElement, SliderControlProps>(
  function SliderControl({ className, ...props }, ref) {
    return (
      <PrimitiveSliderControl
        ref={ref}
        className={cx('kavo-slider-control', className)}
        {...props}
      />
    );
  },
);

SliderControl.displayName = 'Slider.Control';

export type SliderTrackProps = PrimitiveSliderTrackProps;

export const SliderTrack = React.forwardRef<HTMLDivElement, SliderTrackProps>(function SliderTrack(
  { className, ...props },
  ref,
) {
  return (
    <PrimitiveSliderTrack ref={ref} className={cx('kavo-slider-track', className)} {...props} />
  );
});

SliderTrack.displayName = 'Slider.Track';

export type SliderIndicatorProps = PrimitiveSliderIndicatorProps;

export const SliderIndicator = React.forwardRef<HTMLDivElement, SliderIndicatorProps>(
  function SliderIndicator({ className, ...props }, ref) {
    return (
      <PrimitiveSliderIndicator
        ref={ref}
        className={cx('kavo-slider-indicator', className)}
        {...props}
      />
    );
  },
);

SliderIndicator.displayName = 'Slider.Indicator';

export type SliderThumbProps = PrimitiveSliderThumbProps;

export const SliderThumb = React.forwardRef<HTMLDivElement, SliderThumbProps>(function SliderThumb(
  { className, ...props },
  ref,
) {
  return (
    <PrimitiveSliderThumb ref={ref} className={cx('kavo-slider-thumb', className)} {...props} />
  );
});

SliderThumb.displayName = 'Slider.Thumb';

export type SliderValueProps = PrimitiveSliderValueProps;

export const SliderValue = React.forwardRef<HTMLSpanElement, SliderValueProps>(function SliderValue(
  { className, ...props },
  ref,
) {
  return (
    <PrimitiveSliderValue ref={ref} className={cx('kavo-slider-value', className)} {...props} />
  );
});

SliderValue.displayName = 'Slider.Value';

export const Slider = {
  Root: SliderRoot,
  Label: SliderLabel,
  Control: SliderControl,
  Track: SliderTrack,
  Indicator: SliderIndicator,
  Thumb: SliderThumb,
  Value: SliderValue,
};
