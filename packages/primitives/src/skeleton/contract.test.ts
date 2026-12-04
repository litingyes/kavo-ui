import { describe, expect, it } from 'vitest';
import { getSkeletonProps } from './contract';

describe('skeleton contract', () => {
  it('skeleton.hidden: is always hidden from assistive technology', () => {
    expect(getSkeletonProps()['aria-hidden']).toBe(true);
    expect(getSkeletonProps({ variant: 'circle' })['aria-hidden']).toBe(true);
  });

  it('skeleton.variants: defaults to text and forwards the variant', () => {
    expect(getSkeletonProps()['data-variant']).toBe('text');
    expect(getSkeletonProps({ variant: 'circle' })['data-variant']).toBe('circle');
    expect(getSkeletonProps({ variant: 'rect' })['data-variant']).toBe('rect');
  });
});
