import { describe, expect, it } from 'vitest';
import {
  getTooltipIds,
  getTooltipPopupProps,
  getTooltipPositionerProps,
  getTooltipTriggerProps,
} from './contract';

const ids = getTooltipIds('t');

describe('tooltip contract', () => {
  it('tooltip.trigger: describes the trigger only while open', () => {
    expect(getTooltipTriggerProps({ open: false }, ids)['aria-describedby']).toBeUndefined();
    expect(getTooltipTriggerProps({ open: true }, ids)['aria-describedby']).toBe(ids.popupId);
  });

  it('tooltip.popup: uses the tooltip role', () => {
    expect(getTooltipPopupProps({ open: true }, ids)).toStrictEqual({
      role: 'tooltip',
      id: 't-popup',
      'data-kavo-tooltip-popup': '',
      'data-state': 'open',
    });
  });

  it('tooltip.positioner: defaults to the top side', () => {
    expect(getTooltipPositionerProps()['data-side']).toBe('top');
  });
});
