import { describe, expect, it } from 'vitest';
import { getBadgeDotProps, getBadgeRootProps } from './contract';

describe('badge contract', () => {
  it('badge.variants: defaults to neutral and md, and forwards both axes', () => {
    expect(getBadgeRootProps()).toEqual({
      'data-kavo-badge': '',
      'data-variant': 'neutral',
      'data-size': 'md',
    });
    expect(getBadgeRootProps({ variant: 'success', size: 'sm' })).toEqual({
      'data-kavo-badge': '',
      'data-variant': 'success',
      'data-size': 'sm',
    });
  });

  it('badge.dot: hides the decorative dot from assistive technology', () => {
    expect(getBadgeDotProps()).toEqual({
      'data-kavo-badge-dot': '',
      'aria-hidden': true,
    });
  });
});
