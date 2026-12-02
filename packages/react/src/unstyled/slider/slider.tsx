/* oxlint-disable jsx-a11y/no-static-element-interactions -- role=slider is supplied by the contract on the thumb. */
import type { DataAttributes } from '@kavo-ui/core';
import {
  getSliderIndicatorProps,
  getSliderLabelProps,
  getSliderPercent,
  getSliderRootProps,
  getSliderThumbKeyDownHandler,
  getSliderThumbProps,
  getSliderTrackProps,
  getSliderValue,
  getSliderValueProps,
  type SliderOrientation,
  type SliderState,
} from '@kavo-ui/primitives';
import * as React from 'react';
import { useComposedRefs, useStableId } from '../../runtime';
import { SliderContext, useSliderContext, type SliderContextValue } from './context';

function toValues(value: number | number[]): number[] {
  return Array.isArray(value) ? value : [value];
}

export interface SliderRootProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'>, DataAttributes {
  value?: number | number[];
  defaultValue?: number | number[];
  onValueChange?: (value: number | number[]) => void;
  min?: number;
  max?: number;
  step?: number;
  orientation?: SliderOrientation;
  disabled?: boolean;
  format?: (value: number) => string;
}

export const SliderRoot = React.forwardRef<HTMLDivElement, SliderRootProps>(function SliderRoot(
  {
    value,
    defaultValue = 0,
    onValueChange,
    min = 0,
    max = 100,
    step = 1,
    orientation = 'horizontal',
    disabled = false,
    format,
    ...props
  },
  ref,
) {
  const controlled = value !== undefined;
  const [uncontrolled, setUncontrolled] = React.useState(() => toValues(defaultValue));
  const values = controlled ? toValues(value) : uncontrolled;
  const labelId = useStableId();
  const [hasLabel, setHasLabel] = React.useState(false);

  const setValues = React.useCallback(
    (next: number[]) => {
      if (!controlled) setUncontrolled(next);
      onValueChange?.(next.length === 1 ? (next[0] ?? min) : next);
    },
    [controlled, min, onValueChange],
  );

  const state = React.useMemo<SliderState>(
    () => ({ values, min, max, step, orientation, disabled }),
    [values, min, max, step, orientation, disabled],
  );

  const context = React.useMemo<SliderContextValue>(
    () => ({ state, labelId, hasLabel, setHasLabel, setValues, format }),
    [state, labelId, hasLabel, setValues, format],
  );

  return (
    <SliderContext.Provider value={context}>
      <div ref={ref} {...getSliderRootProps(state)} {...props} />
    </SliderContext.Provider>
  );
});

SliderRoot.displayName = 'Slider.Root';

export interface SliderLabelProps extends React.HTMLAttributes<HTMLSpanElement>, DataAttributes {}

export const SliderLabel = React.forwardRef<HTMLSpanElement, SliderLabelProps>(
  function SliderLabel(props, ref) {
    const { labelId, setHasLabel } = useSliderContext('Slider.Label');
    React.useEffect(() => {
      setHasLabel(true);
      return () => setHasLabel(false);
    }, [setHasLabel]);
    return <span ref={ref} {...getSliderLabelProps(labelId)} {...props} />;
  },
);

SliderLabel.displayName = 'Slider.Label';

export interface SliderControlProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const SliderControl = React.forwardRef<HTMLDivElement, SliderControlProps>(
  function SliderControl({ onPointerDown, ...props }, ref) {
    const { state, setValues } = useSliderContext('Slider.Control');
    const controlRef = React.useRef<HTMLDivElement>(null);
    const mergedRef = useComposedRefs(ref, controlRef);

    const move = React.useCallback(
      (event: { clientX: number; clientY: number }) => {
        const control = controlRef.current;
        if (!control || state.disabled) return;
        const rect = control.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const percent =
          state.orientation === 'vertical'
            ? ((rect.bottom - event.clientY) / rect.height) * 100
            : ((event.clientX - rect.left) / rect.width) * 100;
        const next = getSliderValue(state, percent);
        const nearest = state.values.reduce(
          (best, current, index) =>
            Math.abs(current - next) < Math.abs((state.values[best] ?? 0) - next) ? index : best,
          0,
        );
        const values = [...state.values];
        values[nearest] = next;
        setValues(values.toSorted((a, b) => a - b));
      },
      [state, setValues],
    );

    const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
      onPointerDown?.(event);
      if (event.defaultPrevented || state.disabled) return;
      move(event);
      const handleMove = (moveEvent: PointerEvent) => move(moveEvent);
      const handleUp = () => {
        window.removeEventListener('pointermove', handleMove);
        window.removeEventListener('pointerup', handleUp);
      };
      window.addEventListener('pointermove', handleMove);
      window.addEventListener('pointerup', handleUp);
    };

    return (
      <div
        ref={mergedRef}
        data-kavo-slider-control=""
        onPointerDown={handlePointerDown}
        {...props}
      />
    );
  },
);

SliderControl.displayName = 'Slider.Control';

export interface SliderTrackProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const SliderTrack = React.forwardRef<HTMLDivElement, SliderTrackProps>(
  function SliderTrack(props, ref) {
    const { state } = useSliderContext('Slider.Track');
    return <div ref={ref} {...getSliderTrackProps(state)} {...props} />;
  },
);

SliderTrack.displayName = 'Slider.Track';

export interface SliderIndicatorProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const SliderIndicator = React.forwardRef<HTMLDivElement, SliderIndicatorProps>(
  function SliderIndicator({ style, ...props }, ref) {
    const { state } = useSliderContext('Slider.Indicator');
    const sorted = state.values.toSorted((a, b) => a - b);
    const single = sorted.length <= 1;
    const start = single ? 0 : getSliderPercent(state, sorted[0] ?? state.min ?? 0);
    const end = getSliderPercent(state, sorted.at(-1) ?? state.min ?? 0);

    return (
      <div
        ref={ref}
        {...getSliderIndicatorProps(state)}
        style={
          {
            ...style,
            '--kavo-slider-start': `${start}%`,
            '--kavo-slider-size': `${Math.max(0, end - start)}%`,
          } as React.CSSProperties
        }
        {...props}
      />
    );
  },
);

SliderIndicator.displayName = 'Slider.Indicator';

export interface SliderThumbProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  index?: number;
}

export const SliderThumb = React.forwardRef<HTMLDivElement, SliderThumbProps>(function SliderThumb(
  { index = 0, style, onKeyDown, ...props },
  ref,
) {
  const { state, setValues, format, hasLabel, labelId } = useSliderContext('Slider.Thumb');
  const percent = getSliderPercent(state, state.values[index] ?? state.min ?? 0);
  const keyDown = getSliderThumbKeyDownHandler(state, { index, onChange: setValues });

  return (
    <div
      ref={ref}
      {...getSliderThumbProps(state, index, {
        format,
        labelledBy: hasLabel ? labelId : undefined,
      })}
      style={
        {
          ...style,
          '--kavo-slider-value': `${percent}%`,
        } as React.CSSProperties
      }
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!event.defaultPrevented) keyDown(event);
      }}
      {...props}
    />
  );
});

SliderThumb.displayName = 'Slider.Thumb';

export interface SliderValueProps extends React.HTMLAttributes<HTMLSpanElement>, DataAttributes {}

export const SliderValue = React.forwardRef<HTMLSpanElement, SliderValueProps>(
  function SliderValue(props, ref) {
    const { state, format } = useSliderContext('Slider.Value');
    const text = state.values.map((value) => (format ? format(value) : String(value))).join(' – ');
    return (
      <span ref={ref} {...getSliderValueProps()} {...props}>
        {text}
      </span>
    );
  },
);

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
