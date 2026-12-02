import { describe, expect, it } from 'vitest';
import { getContextMenuPositionerProps, getContextMenuTriggerProps } from './contract';

describe('context menu contract', () => {
  it('context-menu.trigger: is keyboard focusable and exposes the menu', () => {
    const props = getContextMenuTriggerProps({ open: true }, 'menu-1');
    expect(props.tabIndex).toBe(0);
    expect(props['aria-haspopup']).toBe('menu');
    expect(props['aria-expanded']).toBe('true');
    expect(props['aria-controls']).toBe('menu-1');
  });

  it('context-menu.positioner: marks positioned state', () => {
    expect(getContextMenuPositionerProps(true)['data-positioned']).toBe('');
  });
});
