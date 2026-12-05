import { describe, expect, it } from 'vitest';
import { getFieldIds } from '../field/contract';
import { getSelectIds, getSelectItemProps, getSelectTriggerProps } from './contract';

const ids = getSelectIds('s');
const state = { open: true, value: 'one' };

describe('select contract', () => {
  it('select.trigger: exposes combobox/listbox relationships', () => {
    const props = getSelectTriggerProps(state, ids);
    expect(props.role).toBe('combobox');
    expect(props['aria-haspopup']).toBe('listbox');
    expect(props['aria-expanded']).toBe('true');
    expect(props['aria-controls']).toBe(ids.popupId);
    expect(props['data-value']).toBe('one');
  });

  it('select.field: adopts the field control id, state and described-by ids', () => {
    const fieldIds = getFieldIds({ baseId: 'f' });
    const props = getSelectTriggerProps({ open: false, value: 'two' }, ids, {
      field: {
        ids: fieldIds,
        invalid: true,
        disabled: true,
        required: true,
        readOnly: false,
        hasDescription: true,
        hasError: true,
      },
    });

    expect(props.id).toBe(fieldIds.controlId);
    expect(props['aria-required']).toBe('true');
    expect(props['aria-invalid']).toBe('true');
    expect(props['aria-describedby']).toBe(`${fieldIds.descriptionId} ${fieldIds.errorId}`);
    expect(props.disabled).toBe(true);
    expect(props['data-value']).toBe('two');
  });

  it('select.item: marks the selected option', () => {
    expect(getSelectItemProps(state, 'one')['aria-selected']).toBe('true');
    expect(getSelectItemProps(state, 'two')['aria-selected']).toBe('false');
    expect(getSelectItemProps(state, 'two', true)['aria-disabled']).toBe('true');
  });
});
