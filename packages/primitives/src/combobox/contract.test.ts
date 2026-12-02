import { describe, expect, it } from 'vitest';
import { getComboboxIds, getComboboxInputProps, getComboboxItemProps } from './contract';

const ids = getComboboxIds('c');

describe('combobox contract', () => {
  it('combobox.input: exposes the combobox role and popup relationship', () => {
    const props = getComboboxInputProps({ open: true, value: null }, ids, { labelledBy: 'label' });
    expect(props.role).toBe('combobox');
    expect(props['aria-autocomplete']).toBe('list');
    expect(props['aria-expanded']).toBe('true');
    expect(props['aria-controls']).toBe(ids.popupId);
    expect(props['aria-labelledby']).toBe('label');
  });

  it('combobox.item: marks the selected option', () => {
    expect(getComboboxItemProps(true, 'i')['aria-selected']).toBe('true');
    expect(getComboboxItemProps(false, 'i')['aria-selected']).toBe('false');
  });
});
