import { describe, expect, it } from 'vitest';
import {
  getCheckboxGroupParentState,
  getCheckboxGroupRootProps,
  getCheckboxIndicatorProps,
  getCheckboxInputProps,
  getCheckboxRootProps,
  getCheckboxStatus,
  isCheckboxGroupChecked,
  toggleCheckboxGroupAll,
  toggleCheckboxGroupValue,
} from './contract';
import { getFieldIds, type FieldControlContext } from '../field/contract';

const field: FieldControlContext = {
  ids: getFieldIds({ baseId: 'f1' }),
  invalid: true,
  disabled: true,
  required: true,
  readOnly: false,
  hasDescription: true,
  hasError: true,
};

describe('checkbox contract', () => {
  it('checkbox.states: maps checked, unchecked and indeterminate', () => {
    expect(getCheckboxStatus({ checked: true })).toBe('checked');
    expect(getCheckboxStatus({ checked: false })).toBe('unchecked');
    expect(getCheckboxStatus({ checked: false, indeterminate: true })).toBe('indeterminate');

    const root = getCheckboxRootProps({ checked: false, indeterminate: true });
    expect(root['data-state']).toBe('indeterminate');
    expect(root['data-indeterminate']).toBe('');
    expect(root['data-checked']).toBeUndefined();
  });

  it('checkbox.field-state: falls back to the field for disabled, required and invalid', () => {
    const root = getCheckboxRootProps({ checked: false, field });
    expect(root['data-disabled']).toBe('');
    expect(root['data-required']).toBe('');
    expect(root['data-invalid']).toBe('');

    const input = getCheckboxInputProps({ checked: false, field });
    expect(input.disabled).toBe(true);
    expect(input.required).toBe(true);
    expect(input['aria-invalid']).toBe('true');
    expect(input['aria-describedby']).toContain(field.ids.descriptionId);
    expect(input['aria-describedby']).toContain(field.ids.errorId);
  });

  it('checkbox.readonly: exposes aria-readonly on the native input', () => {
    const input = getCheckboxInputProps({ checked: true, readOnly: true });
    expect(input['aria-readonly']).toBe('true');
  });

  it('checkbox.indicator: is decorative and mirrors state', () => {
    const props = getCheckboxIndicatorProps({ checked: true });
    expect(props['aria-hidden']).toBe('true');
    expect(props['data-state']).toBe('checked');
  });

  it('checkbox-group.checked: derives item and parent state', () => {
    expect(isCheckboxGroupChecked(['a', 'b'], 'a')).toBe(true);
    expect(isCheckboxGroupChecked(['a'], 'b')).toBe(false);

    expect(getCheckboxGroupParentState(['a', 'b'], ['a', 'b', 'c'])).toEqual({
      checked: false,
      indeterminate: true,
    });
    expect(getCheckboxGroupParentState(['a', 'b', 'c'], ['a', 'b', 'c'])).toEqual({
      checked: true,
      indeterminate: false,
    });
    expect(getCheckboxGroupParentState([], ['a', 'b'])).toEqual({
      checked: false,
      indeterminate: false,
    });
  });

  it('checkbox-group.toggle: adds and removes values without duplicates', () => {
    expect(toggleCheckboxGroupValue(['a'], 'b', true)).toEqual(['a', 'b']);
    expect(toggleCheckboxGroupValue(['a', 'b'], 'a', false)).toEqual(['b']);
    expect(toggleCheckboxGroupValue(['a'], 'a', true)).toEqual(['a']);

    expect(toggleCheckboxGroupAll(['a'], ['a', 'b', 'c'], true)).toEqual(['a', 'b', 'c']);
    expect(toggleCheckboxGroupAll(['a', 'b', 'c'], ['a', 'b', 'c'], false)).toEqual([]);
  });

  it('checkbox-group.aria: renders a named group with field wiring', () => {
    const props = getCheckboxGroupRootProps({
      values: [],
      labelId: 'label',
      describedBy: 'description',
      disabled: true,
      invalid: true,
    });

    expect(props.role).toBe('group');
    expect(props['aria-labelledby']).toBe('label');
    expect(props['aria-describedby']).toBe('description');
    expect(props['data-disabled']).toBe('');
    expect(props['data-invalid']).toBe('');
  });
});
