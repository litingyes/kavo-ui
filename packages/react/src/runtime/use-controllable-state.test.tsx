import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useControllableState } from './use-controllable-state';

describe('useControllableState', () => {
  it('manages uncontrolled state and calls onChange', () => {
    const onChange = vi.fn<(value: number) => void>();
    const { result } = renderHook(() =>
      useControllableState({ defaultValue: 0, onChange, name: 'count' }),
    );

    expect(result.current[0]).toBe(0);
    act(() => result.current[1](1));
    expect(result.current[0]).toBe(1);
    expect(onChange).toHaveBeenCalledWith(1);
  });

  it('supports functional updates', () => {
    const { result } = renderHook(() => useControllableState({ defaultValue: 1 }));

    act(() => result.current[1]((previous) => previous + 1));
    expect(result.current[0]).toBe(2);
  });

  it('does not write internal state when controlled', () => {
    const onChange = vi.fn<(value: number) => void>();
    const { result, rerender } = renderHook(
      ({ value }: { value: number }) =>
        useControllableState({ value, defaultValue: 0, onChange, name: 'count' }),
      { initialProps: { value: 0 } },
    );

    act(() => result.current[1](1));
    expect(result.current[0]).toBe(0);
    expect(onChange).toHaveBeenCalledWith(1);

    rerender({ value: 1 });
    expect(result.current[0]).toBe(1);
  });

  it('does not call onChange for identical values', () => {
    const onChange = vi.fn<(value: number) => void>();
    const { result } = renderHook(() => useControllableState({ defaultValue: 1, onChange }));

    act(() => result.current[1](1));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('keeps the setter stable', () => {
    const { result, rerender } = renderHook(() => useControllableState({ defaultValue: 0 }));
    const first = result.current[1];
    rerender();
    expect(result.current[1]).toBe(first);
  });
});
