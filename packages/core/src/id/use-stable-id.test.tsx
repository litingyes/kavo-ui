import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useStableId } from './use-stable-id';

describe('useStableId', () => {
  it('uses the provided id', () => {
    const { result } = renderHook(() => useStableId('known-id'));
    expect(result.current).toBe('known-id');
  });

  it('generates a stable id without colons', () => {
    const { result, rerender } = renderHook(() => useStableId());
    const first = result.current;
    rerender();
    expect(result.current).toBe(first);
    expect(first).not.toContain(':');
    expect(first.length).toBeGreaterThan(0);
  });
});
