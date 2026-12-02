export interface ProgressState {
  value: number | null;
  min?: number;
  max?: number;
}

export type ProgressStatus = 'indeterminate' | 'progressing' | 'complete';

export function getProgressPercent(state: ProgressState): number {
  const min = state.min ?? 0;
  const max = state.max ?? 100;
  if (state.value === null || max <= min) return 0;
  return Math.min(100, Math.max(0, ((state.value - min) / (max - min)) * 100));
}

export function getProgressStatus(state: ProgressState): ProgressStatus {
  if (state.value === null) return 'indeterminate';
  const max = state.max ?? 100;
  return state.value >= max ? 'complete' : 'progressing';
}

export interface ProgressRootPartProps {
  role: 'progressbar';
  'aria-valuemin': number;
  'aria-valuemax': number;
  'aria-valuenow'?: number;
  'aria-labelledby'?: string;
  'data-kavo-progress': '';
  'data-state': ProgressStatus;
  'data-value'?: string;
}

export function getProgressRootProps(
  state: ProgressState,
  options: { labelledBy?: string } = {},
): ProgressRootPartProps {
  return {
    role: 'progressbar',
    'aria-valuemin': state.min ?? 0,
    'aria-valuemax': state.max ?? 100,
    'aria-valuenow': state.value ?? undefined,
    'aria-labelledby': options.labelledBy,
    'data-kavo-progress': '',
    'data-state': getProgressStatus(state),
    'data-value': state.value === null ? undefined : String(state.value),
  };
}

export interface ProgressTrackPartProps {
  'data-kavo-progress-track': '';
  'data-state': ProgressStatus;
}

export function getProgressTrackProps(state: ProgressState): ProgressTrackPartProps {
  return {
    'data-kavo-progress-track': '',
    'data-state': getProgressStatus(state),
  };
}

export interface ProgressIndicatorPartProps {
  'data-kavo-progress-indicator': '';
  'data-state': ProgressStatus;
}

export function getProgressIndicatorProps(state: ProgressState): ProgressIndicatorPartProps {
  return {
    'data-kavo-progress-indicator': '',
    'data-state': getProgressStatus(state),
  };
}

export interface ProgressLabelPartProps {
  id: string;
  'data-kavo-progress-label': '';
}

export function getProgressLabelProps(id: string): ProgressLabelPartProps {
  return { id, 'data-kavo-progress-label': '' };
}

export interface ProgressValuePartProps {
  'data-kavo-progress-value': '';
  'data-state': ProgressStatus;
}

export function getProgressValueProps(state: ProgressState): ProgressValuePartProps {
  return {
    'data-kavo-progress-value': '',
    'data-state': getProgressStatus(state),
  };
}
