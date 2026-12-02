import { describe, expect, it } from 'vitest';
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
  });

  it('select.item: marks the selected option', () => {
    expect(getSelectItemProps(state, 'one')['aria-selected']).toBe('true');
    expect(getSelectItemProps(state, 'two')['aria-selected']).toBe('false');
    expect(getSelectItemProps(state, 'two', true)['aria-disabled']).toBe('true');
  });
});
