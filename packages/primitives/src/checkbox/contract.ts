import { getFieldDescribedBy, type FieldControlContext } from '../field/contract';

export type CheckboxStatus = 'checked' | 'unchecked' | 'indeterminate';

export interface CheckboxState {
  checked: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  invalid?: boolean;
  field?: FieldControlContext | null;
}

export function getCheckboxStatus(state: CheckboxState): CheckboxStatus {
  if (state.indeterminate) return 'indeterminate';
  return state.checked ? 'checked' : 'unchecked';
}

export interface CheckboxRootPartProps {
  'data-kavo-checkbox': '';
  'data-state': CheckboxStatus;
  'data-checked'?: '';
  'data-indeterminate'?: '';
  'data-disabled'?: '';
  'data-readonly'?: '';
  'data-required'?: '';
  'data-invalid'?: '';
}

export function getCheckboxRootProps(state: CheckboxState): CheckboxRootPartProps {
  const status = getCheckboxStatus(state);
  const field = state.field;
  const disabled = state.disabled ?? field?.disabled ?? false;
  const readOnly = state.readOnly ?? field?.readOnly ?? false;
  const required = state.required ?? field?.required ?? false;
  const invalid = state.invalid ?? field?.invalid ?? false;

  return {
    'data-kavo-checkbox': '',
    'data-state': status,
    'data-checked': status === 'checked' ? '' : undefined,
    'data-indeterminate': status === 'indeterminate' ? '' : undefined,
    'data-disabled': disabled ? '' : undefined,
    'data-readonly': readOnly ? '' : undefined,
    'data-required': required ? '' : undefined,
    'data-invalid': invalid ? '' : undefined,
  };
}

export interface CheckboxInputPartProps {
  type: 'checkbox';
  'data-kavo-checkbox-input': '';
  disabled: boolean;
  required: boolean;
  'aria-invalid'?: 'true';
  'aria-readonly'?: 'true';
  'aria-describedby'?: string;
}

export function getCheckboxInputProps(
  state: CheckboxState,
  describedBy?: string,
): CheckboxInputPartProps {
  const field = state.field;
  const disabled = state.disabled ?? field?.disabled ?? false;
  const required = state.required ?? field?.required ?? false;
  const readOnly = state.readOnly ?? field?.readOnly ?? false;
  const invalid = state.invalid ?? field?.invalid ?? false;

  return {
    type: 'checkbox',
    'data-kavo-checkbox-input': '',
    disabled,
    required,
    'aria-invalid': invalid ? 'true' : undefined,
    'aria-readonly': readOnly ? 'true' : undefined,
    'aria-describedby': describedBy ?? getFieldDescribedBy(field),
  };
}

export interface CheckboxIndicatorPartProps {
  'aria-hidden': 'true';
  'data-kavo-checkbox-indicator': '';
  'data-state': CheckboxStatus;
}

export function getCheckboxIndicatorProps(state: CheckboxState): CheckboxIndicatorPartProps {
  return {
    'aria-hidden': 'true',
    'data-kavo-checkbox-indicator': '',
    'data-state': getCheckboxStatus(state),
  };
}

export interface CheckboxGroupState {
  values: string[];
  allValues?: string[];
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  invalid?: boolean;
  labelId?: string;
  describedBy?: string;
}

export interface CheckboxGroupRootPartProps {
  role: 'group';
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'data-kavo-checkbox-group': '';
  'data-disabled'?: '';
  'data-readonly'?: '';
  'data-required'?: '';
  'data-invalid'?: '';
}

export function getCheckboxGroupRootProps(state: CheckboxGroupState): CheckboxGroupRootPartProps {
  return {
    role: 'group',
    'aria-labelledby': state.labelId,
    'aria-describedby': state.describedBy,
    'data-kavo-checkbox-group': '',
    'data-disabled': state.disabled ? '' : undefined,
    'data-readonly': state.readOnly ? '' : undefined,
    'data-required': state.required ? '' : undefined,
    'data-invalid': state.invalid ? '' : undefined,
  };
}

export function isCheckboxGroupChecked(values: string[], value: string): boolean {
  return values.includes(value);
}

export interface CheckboxGroupParentState {
  checked: boolean;
  indeterminate: boolean;
}

export function getCheckboxGroupParentState(
  values: string[],
  allValues: string[] = [],
): CheckboxGroupParentState {
  if (allValues.length === 0) {
    return { checked: values.length > 0, indeterminate: false };
  }
  const selected = allValues.filter((value) => values.includes(value)).length;
  return {
    checked: selected === allValues.length,
    indeterminate: selected > 0 && selected < allValues.length,
  };
}

export function toggleCheckboxGroupValue(
  values: string[],
  value: string,
  checked: boolean,
): string[] {
  if (checked) return values.includes(value) ? values : [...values, value];
  return values.filter((current) => current !== value);
}

export function toggleCheckboxGroupAll(
  values: string[],
  allValues: string[],
  checked: boolean,
): string[] {
  if (!checked) return values.filter((value) => !allValues.includes(value));
  return [...new Set([...values, ...allValues])];
}
