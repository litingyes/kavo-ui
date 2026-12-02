import { someTrue } from '@kavo-ui/core';

export interface NumberFieldState {
  value: number | null;
  min?: number;
  max?: number;
  step?: number;
  largeStep?: number;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  invalid?: boolean;
}

export function clampNumberFieldValue(state: NumberFieldState, value: number): number {
  const min = state.min ?? Number.NEGATIVE_INFINITY;
  const max = state.max ?? Number.POSITIVE_INFINITY;
  return Math.min(max, Math.max(min, value));
}

export function stepNumberFieldValue(
  state: NumberFieldState,
  value: number | null,
  direction: 1 | -1,
  large = false,
): number {
  const step = large ? (state.largeStep ?? (state.step ?? 1) * 10) : (state.step ?? 1);
  return clampNumberFieldValue(state, (value ?? 0) + step * direction);
}

export interface NumberFieldRootPartProps {
  'data-kavo-number-field': '';
  'data-disabled'?: '';
  'data-readonly'?: '';
  'data-invalid'?: '';
}

export function getNumberFieldRootProps(state: NumberFieldState): NumberFieldRootPartProps {
  return {
    'data-kavo-number-field': '',
    'data-disabled': state.disabled ? '' : undefined,
    'data-readonly': state.readOnly ? '' : undefined,
    'data-invalid': state.invalid ? '' : undefined,
  };
}

export interface NumberFieldGroupPartProps {
  role: 'group';
  'data-kavo-number-field-group': '';
}

export function getNumberFieldGroupProps(): NumberFieldGroupPartProps {
  return { role: 'group', 'data-kavo-number-field-group': '' };
}

export interface NumberFieldInputOptions {
  id?: string;
  name?: string;
  describedBy?: string;
  valueText?: string;
}

export interface NumberFieldInputPartProps {
  role: 'spinbutton';
  type: 'text';
  inputMode: 'decimal';
  autoComplete: 'off';
  spellCheck: false;
  id?: string;
  name?: string;
  'aria-valuemin'?: number;
  'aria-valuemax'?: number;
  'aria-valuenow'?: number;
  'aria-valuetext'?: string;
  'aria-required'?: 'true';
  'aria-invalid'?: 'true';
  'aria-describedby'?: string;
  readOnly: boolean;
  disabled: boolean;
  'data-kavo-number-field-input': '';
  'data-disabled'?: '';
  'data-readonly'?: '';
}

export function getNumberFieldInputProps(
  state: NumberFieldState,
  options: NumberFieldInputOptions = {},
): NumberFieldInputPartProps {
  return {
    role: 'spinbutton',
    type: 'text',
    inputMode: 'decimal',
    autoComplete: 'off',
    spellCheck: false,
    id: options.id,
    name: options.name,
    'aria-valuemin': state.min,
    'aria-valuemax': state.max,
    'aria-valuenow': state.value ?? undefined,
    'aria-valuetext': options.valueText,
    'aria-required': state.required ? 'true' : undefined,
    'aria-invalid': state.invalid ? 'true' : undefined,
    'aria-describedby': options.describedBy,
    readOnly: state.readOnly ?? false,
    disabled: state.disabled ?? false,
    'data-kavo-number-field-input': '',
    'data-disabled': state.disabled ? '' : undefined,
    'data-readonly': state.readOnly ? '' : undefined,
  };
}

export interface NumberFieldButtonPartProps {
  type: 'button';
  disabled: boolean;
  'aria-label': string;
  tabIndex: number;
  'data-kavo-number-field-button': 'decrement' | 'increment';
  'data-disabled'?: '';
}

export function getNumberFieldDecrementProps(state: NumberFieldState): NumberFieldButtonPartProps {
  const atMin = state.value !== null && state.min !== undefined && state.value <= state.min;
  const disabled = someTrue(state.disabled, state.readOnly, atMin);
  return {
    type: 'button',
    disabled,
    'aria-label': 'Decrease',
    tabIndex: -1,
    'data-kavo-number-field-button': 'decrement',
    'data-disabled': disabled ? '' : undefined,
  };
}

export function getNumberFieldIncrementProps(state: NumberFieldState): NumberFieldButtonPartProps {
  const atMax = state.value !== null && state.max !== undefined && state.value >= state.max;
  const disabled = someTrue(state.disabled, state.readOnly, atMax);
  return {
    type: 'button',
    disabled,
    'aria-label': 'Increase',
    tabIndex: -1,
    'data-kavo-number-field-button': 'increment',
    'data-disabled': disabled ? '' : undefined,
  };
}

export interface NumberFieldScrubAreaPartProps {
  'data-kavo-number-field-scrub-area': '';
  'data-disabled'?: '';
}

export function getNumberFieldScrubAreaProps(
  state: NumberFieldState,
): NumberFieldScrubAreaPartProps {
  return {
    'data-kavo-number-field-scrub-area': '',
    'data-disabled': state.disabled || state.readOnly ? '' : undefined,
  };
}

export interface NumberFieldScrubAreaCursorPartProps {
  'aria-hidden': true;
  'data-kavo-number-field-scrub-area-cursor': '';
}

export function getNumberFieldScrubAreaCursorProps(): NumberFieldScrubAreaCursorPartProps {
  return {
    'aria-hidden': true,
    'data-kavo-number-field-scrub-area-cursor': '',
  };
}

export function getNumberFieldInputKeyDownHandler(
  state: NumberFieldState,
  onValueChange: (value: number) => void,
): (event: { key: string; preventDefault: () => void }) => void {
  return (event) => {
    if (state.disabled || state.readOnly) return;
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      onValueChange(stepNumberFieldValue(state, state.value, event.key === 'ArrowUp' ? 1 : -1));
    } else if (event.key === 'PageUp' || event.key === 'PageDown') {
      event.preventDefault();
      onValueChange(
        stepNumberFieldValue(state, state.value, event.key === 'PageUp' ? 1 : -1, true),
      );
    } else if (event.key === 'Home') {
      event.preventDefault();
      onValueChange(state.min ?? state.value ?? 0);
    } else if (event.key === 'End') {
      event.preventDefault();
      onValueChange(state.max ?? state.value ?? 0);
    }
  };
}
