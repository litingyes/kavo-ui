import { describe, expect, it } from 'vitest';
import { getDrawerContentProps, getDrawerHandleProps } from './contract';

describe('drawer contract', () => {
  it('drawer.content: exposes the side and dialog role', () => {
    const props = getDrawerContentProps({ open: true }, 'right');
    expect(props.role).toBe('dialog');
    expect(props['data-side']).toBe('right');
    expect(props['data-state']).toBe('open');
  });

  it('drawer.handle: is decorative', () => {
    expect(getDrawerHandleProps()['aria-hidden']).toBe(true);
  });
});
