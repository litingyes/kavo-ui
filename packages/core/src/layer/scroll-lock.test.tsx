import { renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import {
  lockScroll,
  unlockScroll,
  useScrollLock,
  __getScrollLockCountForTests,
  __resetScrollLockForTests,
} from './scroll-lock';

afterEach(() => {
  __resetScrollLockForTests();
  document.documentElement.style.overflow = '';
  document.body.style.overflow = '';
  document.body.style.paddingRight = '';
});

describe('scroll lock', () => {
  it('reference counts locks and restores the original styles', () => {
    document.documentElement.style.overflow = 'auto';
    document.body.style.overflow = 'scroll';

    lockScroll();
    lockScroll();
    expect(__getScrollLockCountForTests()).toBe(2);
    expect(document.documentElement.style.overflow).toBe('hidden');
    expect(document.body.style.overflow).toBe('hidden');

    unlockScroll();
    expect(document.documentElement.style.overflow).toBe('hidden');

    unlockScroll();
    expect(__getScrollLockCountForTests()).toBe(0);
    expect(document.documentElement.style.overflow).toBe('auto');
    expect(document.body.style.overflow).toBe('scroll');
  });

  it('ignores unbalanced unlocks', () => {
    unlockScroll();
    expect(__getScrollLockCountForTests()).toBe(0);
  });

  it('locks while the hook is active', () => {
    const { rerender } = renderHook(({ active }: { active: boolean }) => useScrollLock(active), {
      initialProps: { active: false },
    });
    expect(document.documentElement.style.overflow).toBe('');

    rerender({ active: true });
    expect(document.documentElement.style.overflow).toBe('hidden');

    rerender({ active: false });
    expect(document.documentElement.style.overflow).toBe('');
  });
});
