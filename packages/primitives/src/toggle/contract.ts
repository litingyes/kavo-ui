export type ToggleStatus = 'pressed' | 'unpressed';

export interface ToggleState {
  pressed: boolean;
  disabled?: boolean;
}

export interface ToggleRootPartProps {
  type: 'button';
  'aria-pressed': 'true' | 'false';
  'data-kavo-toggle': '';
  'data-value'?: string;
  'data-state': ToggleStatus;
  'data-pressed'?: '';
  'data-disabled'?: '';
}

export function getToggleRootProps(state: ToggleState, value?: string): ToggleRootPartProps {
  return {
    type: 'button',
    'aria-pressed': state.pressed ? 'true' : 'false',
    'data-kavo-toggle': '',
    'data-value': value,
    'data-state': state.pressed ? 'pressed' : 'unpressed',
    'data-pressed': state.pressed ? '' : undefined,
    'data-disabled': state.disabled ? '' : undefined,
  };
}

export type ToggleGroupOrientation = 'horizontal' | 'vertical';

export interface ToggleGroupState {
  multiple?: boolean;
  orientation?: ToggleGroupOrientation;
  disabled?: boolean;
}

export interface ToggleGroupRootPartProps {
  role: 'group';
  'data-kavo-toggle-group': '';
  'data-orientation': ToggleGroupOrientation;
  'data-disabled'?: '';
}

export function getToggleGroupRootProps(state: ToggleGroupState = {}): ToggleGroupRootPartProps {
  return {
    role: 'group',
    'data-kavo-toggle-group': '',
    'data-orientation': state.orientation ?? 'horizontal',
    'data-disabled': state.disabled ? '' : undefined,
  };
}

/** Normalize the single/multiple union into the internal array form. */
export function normalizeToggleGroupValue(
  value: string | string[] | undefined,
  multiple: boolean,
): string[] {
  if (value === undefined) return [];
  if (Array.isArray(value)) return multiple ? value : value.slice(0, 1);
  return value.length > 0 ? [value] : [];
}

export function serializeToggleGroupValue(values: string[], multiple: boolean): string | string[] {
  return multiple ? values : (values[0] ?? '');
}

export function toggleGroupValue(
  values: string[],
  value: string,
  pressed: boolean,
  multiple: boolean,
): string[] {
  if (!multiple) return pressed ? [value] : [];
  if (pressed) return values.includes(value) ? values : [...values, value];
  return values.filter((current) => current !== value);
}
