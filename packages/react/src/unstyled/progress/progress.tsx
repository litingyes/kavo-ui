import type { DataAttributes } from '@kavo-ui/core';
import {
  getProgressIndicatorProps,
  getProgressLabelProps,
  getProgressPercent,
  getProgressRootProps,
  getProgressTrackProps,
  getProgressValueProps,
  type ProgressState,
} from '@kavo-ui/primitives';
import * as React from 'react';
import { useStableId } from '../../runtime';
import { ProgressContext, useProgressContext, type ProgressContextValue } from './context';

export interface ProgressRootProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'>, DataAttributes {
  value: number | null;
  min?: number;
  max?: number;
  children?: React.ReactNode;
}

export const ProgressRoot = React.forwardRef<HTMLDivElement, ProgressRootProps>(
  function ProgressRoot({ value, min = 0, max = 100, ...props }, ref) {
    const labelId = useStableId();
    const [hasLabel, setHasLabel] = React.useState(false);
    const state = React.useMemo<ProgressState>(() => ({ value, min, max }), [value, min, max]);
    const context = React.useMemo<ProgressContextValue>(
      () => ({ state, labelId, setHasLabel }),
      [state, labelId],
    );

    return (
      <ProgressContext.Provider value={context}>
        <div
          ref={ref}
          {...getProgressRootProps(state, { labelledBy: hasLabel ? labelId : undefined })}
          {...props}
        />
      </ProgressContext.Provider>
    );
  },
);

ProgressRoot.displayName = 'Progress.Root';

export interface ProgressLabelProps extends React.HTMLAttributes<HTMLSpanElement>, DataAttributes {}

export const ProgressLabel = React.forwardRef<HTMLSpanElement, ProgressLabelProps>(
  function ProgressLabel(props, ref) {
    const { labelId, setHasLabel } = useProgressContext('Progress.Label');
    React.useEffect(() => {
      setHasLabel(true);
      return () => setHasLabel(false);
    }, [setHasLabel]);

    return <span ref={ref} {...getProgressLabelProps(labelId)} {...props} />;
  },
);

ProgressLabel.displayName = 'Progress.Label';

export interface ProgressTrackProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const ProgressTrack = React.forwardRef<HTMLDivElement, ProgressTrackProps>(
  function ProgressTrack(props, ref) {
    const { state } = useProgressContext('Progress.Track');
    return <div ref={ref} {...getProgressTrackProps(state)} {...props} />;
  },
);

ProgressTrack.displayName = 'Progress.Track';

export interface ProgressIndicatorProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const ProgressIndicator = React.forwardRef<HTMLDivElement, ProgressIndicatorProps>(
  function ProgressIndicator({ style, ...props }, ref) {
    const { state } = useProgressContext('Progress.Indicator');
    const percent = getProgressPercent(state);

    return (
      <div
        ref={ref}
        {...getProgressIndicatorProps(state)}
        style={
          {
            ...style,
            '--kavo-progress-value': `${percent}%`,
          } as React.CSSProperties
        }
        {...props}
      />
    );
  },
);

ProgressIndicator.displayName = 'Progress.Indicator';

export interface ProgressValueProps extends React.HTMLAttributes<HTMLSpanElement>, DataAttributes {
  format?: (value: number | null) => string;
}

export const ProgressValue = React.forwardRef<HTMLSpanElement, ProgressValueProps>(
  function ProgressValue({ format, children, ...props }, ref) {
    const { state } = useProgressContext('Progress.Value');
    const text = format ? format(state.value) : state.value === null ? '' : String(state.value);

    return (
      <span ref={ref} {...getProgressValueProps(state)} {...props}>
        {children ?? text}
      </span>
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
