import { getFieldDescribedBy, type FieldControlContext } from '../field/contract';

export type RadioStatus = 'checked' | 'unchecked';

export interface RadioState {
  checked: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  invalid?: boolean;
  field?: FieldControlContext | null;
}

export interface RadioRootPartProps {
  'data-kavo-radio': '';
  'data-state': RadioStatus;
  'data-checked'?: '';
  'data-disabled'?: '';
  'data-readonly'?: '';
  'data-required'?: '';
  'data-invalid'?: '';
}

export function getRadioRootProps(state: RadioState): RadioRootPartProps {
  const field = state.field;
  const disabled = state.disabled ?? field?.disabled ?? false;
  const readOnly = state.readOnly ?? field?.readOnly ?? false;
  const required = state.required ?? field?.required ?? false;
  const invalid = state.invalid ?? field?.invalid ?? false;

  return {
    'data-kavo-radio': '',
    'data-state': state.checked ? 'checked' : 'unchecked',
    'data-checked': state.checked ? '' : undefined,
    'data-disabled': disabled ? '' : undefined,
    'data-readonly': readOnly ? '' : undefined,
    'data-required': required ? '' : undefined,
    'data-invalid': invalid ? '' : undefined,
  };
}

export interface RadioInputPartProps {
  type: 'radio';
  'data-kavo-radio-input': '';
  disabled: boolean;
  required: boolean;
  'aria-invalid'?: 'true';
  'aria-readonly'?: 'true';
  'aria-describedby'?: string;
}

export function getRadioInputProps(state: RadioState, describedBy?: string): RadioInputPartProps {
  const field = state.field;
  const disabled = state.disabled ?? field?.disabled ?? false;
  const required = state.required ?? field?.required ?? false;
  const readOnly = state.readOnly ?? field?.readOnly ?? false;
  const invalid = state.invalid ?? field?.invalid ?? false;

  return {
    type: 'radio',
    'data-kavo-radio-input': '',
    disabled,
    required,
    'aria-invalid': invalid ? 'true' : undefined,
    'aria-readonly': readOnly ? 'true' : undefined,
    'aria-describedby': describedBy ?? getFieldDescribedBy(field),
  };
}

export interface RadioIndicatorPartProps {
  'aria-hidden': 'true';
  'data-kavo-radio-indicator': '';
  'data-state': RadioStatus;
}

export function getRadioIndicatorProps(state: RadioState): RadioIndicatorPartProps {
  return {
    'aria-hidden': 'true',
    'data-kavo-radio-indicator': '',
    'data-state': state.checked ? 'checked' : 'unchecked',
  };
}

export interface RadioGroupState {
  value: string | null;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  invalid?: boolean;
  labelId?: string;
  describedBy?: string;
  name?: string;
}

export interface RadioGroupRootPartProps {
  role: 'radiogroup';
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-required'?: 'true';
  'aria-invalid'?: 'true';
  'data-kavo-radio-group': '';
  'data-disabled'?: '';
  'data-readonly'?: '';
  'data-required'?: '';
  'data-invalid'?: '';
}

export function getRadioGroupRootProps(state: RadioGroupState): RadioGroupRootPartProps {
  return {
    role: 'radiogroup',
    'aria-labelledby': state.labelId,
    'aria-describedby': state.describedBy,
    'aria-required': state.required ? 'true' : undefined,
    'aria-invalid': state.invalid ? 'true' : undefined,
    'data-kavo-radio-group': '',
    'data-disabled': state.disabled ? '' : undefined,
    'data-readonly': state.readOnly ? '' : undefined,
    'data-required': state.required ? '' : undefined,
    'data-invalid': state.invalid ? '' : undefined,
  };
}
