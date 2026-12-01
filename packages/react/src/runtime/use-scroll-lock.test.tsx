import { renderHook } from '@testing-library/react';
import { __getScrollLockCountForTests, __resetScrollLockForTests } from '@kavo-ui/core';
import { afterEach, describe, expect, it } from 'vitest';
import { useScrollLock } from './use-scroll-lock';

afterEach(() => {
  __resetScrollLockForTests();
  document.documentElement.style.overflow = '';
  document.body.style.overflow = '';
  document.body.style.paddingRight = '';
});

describe('useScrollLock', () => {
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

  it('reference counts with the shared lock', () => {
    renderHook(() => useScrollLock(true));
    expect(__getScrollLockCountForTests()).toBe(1);
  });
});
