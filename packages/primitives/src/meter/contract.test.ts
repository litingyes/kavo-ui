import { describe, expect, it } from 'vitest';
import { getMeterPercent, getMeterRootProps, getMeterStatus } from './contract';

describe('meter contract', () => {
  it('meter.percent: clamps to the range', () => {
    expect(getMeterPercent({ value: 50 })).toBe(50);
    expect(getMeterPercent({ value: 200 })).toBe(100);
    expect(getMeterPercent({ value: -1 })).toBe(0);
  });

  it('meter.status: compares the current and optimum regions', () => {
    const base = { value: 50, low: 25, high: 75, optimum: 50 };
    expect(getMeterStatus(base)).toBe('optimal');
    expect(getMeterStatus({ ...base, optimum: 90 })).toBe('suboptimal');
    expect(getMeterStatus({ ...base, value: 10, optimum: 90 })).toBe('poor');
    expect(getMeterStatus({ value: 50 })).toBe('none');
  });

  it('meter.root: exposes role and aria values', () => {
    const props = getMeterRootProps({ value: 42 }, { labelledBy: 'label' });
    expect(props.role).toBe('meter');
    expect(props['aria-valuenow']).toBe(42);
    expect(props['aria-valuemin']).toBe(0);
    expect(props['aria-valuemax']).toBe(100);
    expect(props['aria-labelledby']).toBe('label');
    expect(props['data-status']).toBe('none');
  });
});
