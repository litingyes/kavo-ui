import { describe, expect, it } from 'vitest';
import {
  getPopoverPopupProps,
  getPopoverPositionerProps,
  getPopoverTriggerProps,
} from './contract';

const ids = { triggerId: 't', popupId: 'p', titleId: 'ti', descriptionId: 'd' };

describe('popover contract', () => {
  it('popover.trigger: exposes a dialog popup relationship', () => {
    const closed = getPopoverTriggerProps({ open: false }, ids);
    expect(closed['aria-haspopup']).toBe('dialog');
    expect(closed['aria-expanded']).toBe('false');
    expect(closed['aria-controls']).toBeUndefined();
    expect(getPopoverTriggerProps({ open: true }, ids)['aria-controls']).toBe('p');
  });

  it('popover.popup: is named by its title or label', () => {
    const titled = getPopoverPopupProps({ open: true }, ids, { hasTitle: true });
    expect(titled.role).toBe('dialog');
    expect(titled['aria-labelledby']).toBe('ti');
    expect(getPopoverPopupProps({ open: true }, ids, { ariaLabel: 'Filters' })['aria-label']).toBe(
      'Filters',
    );
  });

  it('popover.positioner: exposes side, align and positioned data', () => {
    const props = getPopoverPositionerProps({ side: 'top', align: 'start', positioned: true });
    expect(props['data-side']).toBe('top');
    expect(props['data-align']).toBe('start');
    expect(props['data-positioned']).toBe('');
  });
});
