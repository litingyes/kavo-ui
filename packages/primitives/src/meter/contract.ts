export interface MeterState {
  value: number;
  min?: number;
  max?: number;
  low?: number;
  high?: number;
  optimum?: number;
}

export type MeterStatus = 'none' | 'optimal' | 'suboptimal' | 'poor';

export function getMeterPercent(state: MeterState): number {
  const min = state.min ?? 0;
  const max = state.max ?? 100;
  if (max <= min) return 0;
  return Math.min(100, Math.max(0, ((state.value - min) / (max - min)) * 100));
}

function region(value: number, low: number, high: number): number {
  if (value < low) return 0;
  if (value > high) return 2;
  return 1;
}

export function getMeterStatus(state: MeterState): MeterStatus {
  const { low, high, optimum } = state;
  if (low === undefined || high === undefined || optimum === undefined) return 'none';
  const current = region(state.value, low, high);
  const target = region(optimum, low, high);
  if (current === target) return 'optimal';
  return Math.abs(current - target) === 1 ? 'suboptimal' : 'poor';
}

export interface MeterRootPartProps {
  role: 'meter';
  'aria-valuemin': number;
  'aria-valuemax': number;
  'aria-valuenow': number;
  'aria-labelledby'?: string;
  'data-kavo-meter': '';
  'data-status': MeterStatus;
  'data-value': string;
}

export function getMeterRootProps(
  state: MeterState,
  options: { labelledBy?: string } = {},
): MeterRootPartProps {
  return {
    role: 'meter',
    'aria-valuemin': state.min ?? 0,
    'aria-valuemax': state.max ?? 100,
    'aria-valuenow': state.value,
    'aria-labelledby': options.labelledBy,
    'data-kavo-meter': '',
    'data-status': getMeterStatus(state),
    'data-value': String(state.value),
  };
}

export interface MeterTrackPartProps {
  'data-kavo-meter-track': '';
  'data-status': MeterStatus;
}

export function getMeterTrackProps(state: MeterState): MeterTrackPartProps {
  return { 'data-kavo-meter-track': '', 'data-status': getMeterStatus(state) };
}

export interface MeterIndicatorPartProps {
  'data-kavo-meter-indicator': '';
  'data-status': MeterStatus;
}

export function getMeterIndicatorProps(state: MeterState): MeterIndicatorPartProps {
  return { 'data-kavo-meter-indicator': '', 'data-status': getMeterStatus(state) };
}

export interface MeterLabelPartProps {
  id: string;
  'data-kavo-meter-label': '';
}

export function getMeterLabelProps(id: string): MeterLabelPartProps {
  return { id, 'data-kavo-meter-label': '' };
}

export interface MeterValuePartProps {
  'data-kavo-meter-value': '';
  'data-status': MeterStatus;
}

export function getMeterValueProps(state: MeterState): MeterValuePartProps {
  return { 'data-kavo-meter-value': '', 'data-status': getMeterStatus(state) };
}
