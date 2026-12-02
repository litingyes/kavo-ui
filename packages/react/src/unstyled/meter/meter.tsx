import type { DataAttributes } from '@kavo-ui/core';
import {
  getMeterIndicatorProps,
  getMeterLabelProps,
  getMeterPercent,
  getMeterRootProps,
  getMeterTrackProps,
  getMeterValueProps,
  type MeterState,
} from '@kavo-ui/primitives';
import * as React from 'react';
import { useStableId } from '../../runtime';
import { MeterContext, useMeterContext, type MeterContextValue } from './context';

export interface MeterRootProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  value: number;
  min?: number;
  max?: number;
  low?: number;
  high?: number;
  optimum?: number;
}

export const MeterRoot = React.forwardRef<HTMLDivElement, MeterRootProps>(function MeterRoot(
  { value, min = 0, max = 100, low, high, optimum, ...props },
  ref,
) {
  const labelId = useStableId();
  const [hasLabel, setHasLabel] = React.useState(false);
  const state = React.useMemo<MeterState>(
    () => ({ value, min, max, low, high, optimum }),
    [value, min, max, low, high, optimum],
  );
  const context = React.useMemo<MeterContextValue>(
    () => ({ state, labelId, setHasLabel }),
    [state, labelId],
  );

  return (
    <MeterContext.Provider value={context}>
      <div
        ref={ref}
        {...getMeterRootProps(state, { labelledBy: hasLabel ? labelId : undefined })}
        {...props}
      />
    </MeterContext.Provider>
  );
});

MeterRoot.displayName = 'Meter.Root';

export interface MeterLabelProps extends React.HTMLAttributes<HTMLSpanElement>, DataAttributes {}

export const MeterLabel = React.forwardRef<HTMLSpanElement, MeterLabelProps>(
  function MeterLabel(props, ref) {
    const { labelId, setHasLabel } = useMeterContext('Meter.Label');
    React.useEffect(() => {
      setHasLabel(true);
      return () => setHasLabel(false);
    }, [setHasLabel]);

    return <span ref={ref} {...getMeterLabelProps(labelId)} {...props} />;
  },
);

MeterLabel.displayName = 'Meter.Label';

export interface MeterTrackProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const MeterTrack = React.forwardRef<HTMLDivElement, MeterTrackProps>(
  function MeterTrack(props, ref) {
    const { state } = useMeterContext('Meter.Track');
    return <div ref={ref} {...getMeterTrackProps(state)} {...props} />;
  },
);

MeterTrack.displayName = 'Meter.Track';

export interface MeterIndicatorProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const MeterIndicator = React.forwardRef<HTMLDivElement, MeterIndicatorProps>(
  function MeterIndicator({ style, ...props }, ref) {
    const { state } = useMeterContext('Meter.Indicator');
    return (
      <div
        ref={ref}
        {...getMeterIndicatorProps(state)}
        style={
          {
            ...style,
            '--kavo-meter-value': `${getMeterPercent(state)}%`,
          } as React.CSSProperties
        }
        {...props}
      />
    );
  },
);

MeterIndicator.displayName = 'Meter.Indicator';

export interface MeterValueProps extends React.HTMLAttributes<HTMLSpanElement>, DataAttributes {
  format?: (value: number) => string;
}

export const MeterValue = React.forwardRef<HTMLSpanElement, MeterValueProps>(function MeterValue(
  { format, children, ...props },
  ref,
) {
  const { state } = useMeterContext('Meter.Value');
  return (
    <span ref={ref} {...getMeterValueProps(state)} {...props}>
      {children ?? (format ? format(state.value) : String(state.value))}
    </span>
  );
});

MeterValue.displayName = 'Meter.Value';

export const Meter = {
  Root: MeterRoot,
  Label: MeterLabel,
  Track: MeterTrack,
  Indicator: MeterIndicator,
  Value: MeterValue,
};
