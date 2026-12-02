import { describe, expect, it } from 'vitest';
import {
  getMenuCheckboxItemProps,
  getMenuIds,
  getMenuRadioItemProps,
  getMenuTriggerProps,
} from './contract';

const ids = getMenuIds('m');

describe('menu contract', () => {
  it('menu.trigger: exposes menu relationships', () => {
    const props = getMenuTriggerProps({ open: true }, ids);
    expect(props['aria-haspopup']).toBe('menu');
    expect(props['aria-expanded']).toBe('true');
    expect(props['aria-controls']).toBe(ids.popupId);
  });

  it('menu.checkbox-item: exposes checked state', () => {
    expect(getMenuCheckboxItemProps(true)['aria-checked']).toBe('true');
    expect(getMenuCheckboxItemProps(false)['data-state']).toBe('unchecked');
  });

  it('menu.radio-item: uses menuitemradio', () => {
    expect(getMenuRadioItemProps(true).role).toBe('menuitemradio');
    expect(getMenuRadioItemProps(true)['aria-checked']).toBe('true');
  });
});
