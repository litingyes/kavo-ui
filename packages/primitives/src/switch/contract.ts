import { getFieldDescribedBy, type FieldControlContext } from '../field/contract';

export interface SwitchState {
  checked: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  invalid?: boolean;
  field?: FieldControlContext | null;
}

export type SwitchStatus = 'checked' | 'unchecked';

export function getSwitchStatus(state: SwitchState): SwitchStatus {
  return state.checked ? 'checked' : 'unchecked';
}

export interface SwitchRootPartProps {
  'data-kavo-switch': '';
  'data-state': SwitchStatus;
  'data-checked'?: '';
  'data-disabled'?: '';
  'data-readonly'?: '';
  'data-required'?: '';
  'data-invalid'?: '';
}

export function getSwitchRootProps(state: SwitchState): SwitchRootPartProps {
  const field = state.field;
  const disabled = state.disabled ?? field?.disabled ?? false;
  const readOnly = state.readOnly ?? field?.readOnly ?? false;
  const required = state.required ?? field?.required ?? false;
  const invalid = state.invalid ?? field?.invalid ?? false;

  return {
    'data-kavo-switch': '',
    'data-state': getSwitchStatus(state),
    'data-checked': state.checked ? '' : undefined,
    'data-disabled': disabled ? '' : undefined,
    'data-readonly': readOnly ? '' : undefined,
    'data-required': required ? '' : undefined,
    'data-invalid': invalid ? '' : undefined,
  };
}

export interface SwitchInputPartProps {
  type: 'checkbox';
  role: 'switch';
  'data-kavo-switch-input': '';
  disabled: boolean;
  required: boolean;
  'aria-invalid'?: 'true';
  'aria-readonly'?: 'true';
  'aria-describedby'?: string;
}

export function getSwitchInputProps(
  state: SwitchState,
  describedBy?: string,
): SwitchInputPartProps {
  const field = state.field;
  const disabled = state.disabled ?? field?.disabled ?? false;
  const required = state.required ?? field?.required ?? false;
  const readOnly = state.readOnly ?? field?.readOnly ?? false;
  const invalid = state.invalid ?? field?.invalid ?? false;

  return {
    type: 'checkbox',
    role: 'switch',
    'data-kavo-switch-input': '',
    disabled,
    required,
    'aria-invalid': invalid ? 'true' : undefined,
    'aria-readonly': readOnly ? 'true' : undefined,
    'aria-describedby': describedBy ?? getFieldDescribedBy(field),
  };
}

export interface SwitchThumbPartProps {
  'aria-hidden': 'true';
  'data-kavo-switch-thumb': '';
  'data-state': SwitchStatus;
}

export function getSwitchThumbProps(state: SwitchState): SwitchThumbPartProps {
  return {
    'aria-hidden': 'true',
    'data-kavo-switch-thumb': '',
    'data-state': getSwitchStatus(state),
  };
}
