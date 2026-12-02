import { describe, expect, it } from 'vitest';
import {
  getRadioGroupRootProps,
  getRadioIndicatorProps,
  getRadioInputProps,
  getRadioRootProps,
} from './contract';

describe('radio contract', () => {
  it('radio.state: maps checked and disabled', () => {
    const root = getRadioRootProps({ checked: true, disabled: true });
    expect(root['data-state']).toBe('checked');
    expect(root['data-checked']).toBe('');
    expect(root['data-disabled']).toBe('');

    const unchecked = getRadioRootProps({ checked: false });
    expect(unchecked['data-state']).toBe('unchecked');
    expect(unchecked['data-checked']).toBeUndefined();
  });

  it('radio.input: uses a native radio input', () => {
    const input = getRadioInputProps({ checked: false, required: true });
    expect(input.type).toBe('radio');
    expect(input.required).toBe(true);
    expect(input['data-kavo-radio-input']).toBe('');
  });

  it('radio.readonly: exposes aria-readonly', () => {
    expect(getRadioInputProps({ checked: false, readOnly: true })['aria-readonly']).toBe('true');
  });

  it('radio.indicator: is decorative', () => {
    const indicator = getRadioIndicatorProps({ checked: true });
    expect(indicator['aria-hidden']).toBe('true');
    expect(indicator['data-state']).toBe('checked');
  });

  it('radio-group.aria: renders a named radiogroup with required/invalid state', () => {
    const props = getRadioGroupRootProps({
      value: 'a',
      labelId: 'label',
      describedBy: 'description',
      required: true,
      invalid: true,
    });

    expect(props.role).toBe('radiogroup');
    expect(props['aria-labelledby']).toBe('label');
    expect(props['aria-describedby']).toBe('description');
    expect(props['aria-required']).toBe('true');
    expect(props['aria-invalid']).toBe('true');
    expect(props['data-kavo-radio-group']).toBe('');
  });
});
