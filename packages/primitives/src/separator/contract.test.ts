import { describe, expect, it } from 'vitest';
import { getSeparatorProps } from './contract';

describe('separator contract', () => {
  it('separator.horizontal: relies on native hr semantics', () => {
    const props = getSeparatorProps();
    expect(props['data-orientation']).toBe('horizontal');
    expect(props.role).toBeUndefined();
    expect(props['aria-orientation']).toBeUndefined();
    expect(props['data-kavo-separator']).toBe('');
  });

  it('separator.vertical: exposes an explicit separator role', () => {
    const props = getSeparatorProps({ orientation: 'vertical' });
    expect(props.role).toBe('separator');
    expect(props['aria-orientation']).toBe('vertical');
  });

  it('separator.decorative: hides the separator from assistive technology', () => {
    const props = getSeparatorProps({ decorative: true });
    expect(props.role).toBe('none');
    expect(props['aria-hidden']).toBe(true);
  });
});
