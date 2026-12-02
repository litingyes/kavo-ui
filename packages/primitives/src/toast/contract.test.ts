import { describe, expect, it } from 'vitest';
import { getToastProps, getToastViewportProps } from './contract';

describe('toast contract', () => {
  it('toast.root: is an atomic polite status region', () => {
    const props = getToastProps({ open: true });
    expect(props.role).toBe('status');
    expect(props['aria-live']).toBe('polite');
    expect(props['aria-atomic']).toBe('true');
    expect(props['data-state']).toBe('open');
  });

  it('toast.viewport: marks the viewport', () => {
    expect(getToastViewportProps()['data-kavo-toast-viewport']).toBe('');
  });
});
