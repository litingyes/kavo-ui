export type SliderOrientation = 'horizontal' | 'vertical';

export interface SliderState {
  values: number[];
  min?: number;
  max?: number;
  step?: number;
  orientation?: SliderOrientation;
  disabled?: boolean;
}

export function getSliderPercent(state: SliderState, value: number): number {
  const min = state.min ?? 0;
  const max = state.max ?? 100;
  if (max <= min) return 0;
  return Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
}

export function getSliderValue(state: SliderState, percent: number): number {
  const min = state.min ?? 0;
  const max = state.max ?? 100;
  const step = state.step ?? 1;
  const raw = min + ((max - min) * percent) / 100;
  const stepped = Math.round((raw - min) / step) * step + min;
  return Math.min(max, Math.max(min, Number(stepped.toFixed(10))));
}

export interface SliderRootPartProps {
  'data-kavo-slider': '';
  'data-orientation': SliderOrientation;
  'data-disabled'?: '';
}

export function getSliderRootProps(state: SliderState): SliderRootPartProps {
  return {
    'data-kavo-slider': '',
    'data-orientation': state.orientation ?? 'horizontal',
    'data-disabled': state.disabled ? '' : undefined,
  };
}

export interface SliderLabelPartProps {
  id: string;
  'data-kavo-slider-label': '';
}

export function getSliderLabelProps(id: string): SliderLabelPartProps {
  return { id, 'data-kavo-slider-label': '' };
}

export interface SliderTrackPartProps {
  'data-kavo-slider-track': '';
  'data-orientation': SliderOrientation;
  'data-disabled'?: '';
}

export function getSliderTrackProps(state: SliderState): SliderTrackPartProps {
  return {
    'data-kavo-slider-track': '',
    'data-orientation': state.orientation ?? 'horizontal',
    'data-disabled': state.disabled ? '' : undefined,
  };
}

export interface SliderIndicatorPartProps {
  'data-kavo-slider-indicator': '';
  'data-disabled'?: '';
}

export function getSliderIndicatorProps(state: SliderState): SliderIndicatorPartProps {
  return { 'data-kavo-slider-indicator': '', 'data-disabled': state.disabled ? '' : undefined };
}

export interface SliderThumbPartProps {
  role: 'slider';
  tabIndex: number;
  'aria-valuemin': number;
  'aria-valuemax': number;
  'aria-valuenow': number;
  'aria-valuetext'?: string;
  'aria-labelledby'?: string;
  'aria-orientation': SliderOrientation;
  'aria-disabled'?: 'true';
  'data-kavo-slider-thumb': '';
  'data-orientation': SliderOrientation;
  'data-disabled'?: '';
}

export function getSliderThumbProps(
  state: SliderState,
  index: number,
  options: { format?: (value: number) => string; labelledBy?: string } = {},
): SliderThumbPartProps {
  const value = state.values[index] ?? state.min ?? 0;
  return {
    role: 'slider',
    tabIndex: state.disabled ? -1 : 0,
    'aria-valuemin': state.min ?? 0,
    'aria-valuemax': state.max ?? 100,
    'aria-valuenow': value,
    'aria-valuetext': options.format?.(value),
    'aria-labelledby': options.labelledBy,
    'aria-orientation': state.orientation ?? 'horizontal',
    'aria-disabled': state.disabled ? 'true' : undefined,
    'data-kavo-slider-thumb': '',
    'data-orientation': state.orientation ?? 'horizontal',
    'data-disabled': state.disabled ? '' : undefined,
  };
}

export interface SliderValuePartProps {
  'data-kavo-slider-value': '';
}

export function getSliderValueProps(): SliderValuePartProps {
  return { 'data-kavo-slider-value': '' };
}

export interface SliderKeyDownOptions {
  index: number;
  onChange: (values: number[]) => void;
}

export function getSliderThumbKeyDownHandler(
  state: SliderState,
  { index, onChange }: SliderKeyDownOptions,
): (event: { key: string; preventDefault: () => void }) => void {
  const step = state.step ?? 1;
  const largeStep = Math.max(
    step,
    state.max !== undefined && state.min !== undefined ? (state.max - state.min) / 10 : step * 10,
  );

  return (event) => {
    if (state.disabled) return;
    const values = [...state.values];
    const current = values[index] ?? state.min ?? 0;
    let next = current;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = current + step;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = current - step;
    else if (event.key === 'PageUp') next = current + largeStep;
    else if (event.key === 'PageDown') next = current - largeStep;
    else if (event.key === 'Home') next = state.min ?? 0;
    else if (event.key === 'End') next = state.max ?? 100;
    else return;
    event.preventDefault();
    next = Math.min(state.max ?? 100, Math.max(state.min ?? 0, Number(next.toFixed(10))));
    values[index] = next;
    onChange(values.toSorted((a, b) => a - b));
  };
}
