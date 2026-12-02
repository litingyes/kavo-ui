import { describe, expect, it } from 'vitest';
import { getSwitchInputProps, getSwitchRootProps, getSwitchThumbProps } from './contract';
import { getFieldIds, type FieldControlContext } from '../field/contract';

const field: FieldControlContext = {
  ids: getFieldIds({ baseId: 's1' }),
  invalid: true,
  disabled: true,
  required: true,
  readOnly: false,
  hasDescription: true,
  hasError: true,
};

describe('switch contract', () => {
  it('switch.native-element: exposes role switch on a native checkbox input', () => {
    const props = getSwitchInputProps({ checked: false });
    expect(props.type).toBe('checkbox');
    expect(props.role).toBe('switch');
    expect(props['data-kavo-switch-input']).toBe('');
  });

  it('switch.state: maps checked and field flags', () => {
    const root = getSwitchRootProps({ checked: true, field });
    expect(root['data-state']).toBe('checked');
    expect(root['data-checked']).toBe('');
    expect(root['data-disabled']).toBe('');
    expect(root['data-required']).toBe('');
    expect(root['data-invalid']).toBe('');
  });

  it('switch.field: wires describedby and readonly', () => {
    const input = getSwitchInputProps({ checked: false, readOnly: true, field });
    expect(input['aria-readonly']).toBe('true');
    expect(input['aria-describedby']).toContain(field.ids.descriptionId);
    expect(input['aria-describedby']).toContain(field.ids.errorId);
  });

  it('switch.thumb: is decorative and mirrors state', () => {
    const thumb = getSwitchThumbProps({ checked: false });
    expect(thumb['aria-hidden']).toBe('true');
    expect(thumb['data-state']).toBe('unchecked');
  });
});
