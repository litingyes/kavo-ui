import { describe, expect, it } from 'vitest';
import {
  getProgressPercent,
  getProgressStatus,
  getProgressRootProps,
  getProgressTrackProps,
} from './contract';

describe('progress contract', () => {
  it('progress.percent: clamps to the min and max range', () => {
    expect(getProgressPercent({ value: 50 })).toBe(50);
    expect(getProgressPercent({ value: 150 })).toBe(100);
    expect(getProgressPercent({ value: -10 })).toBe(0);
    expect(getProgressPercent({ value: 5, min: 0, max: 10 })).toBe(50);
  });

  it('progress.status: maps indeterminate and complete states', () => {
    expect(getProgressStatus({ value: null })).toBe('indeterminate');
    expect(getProgressStatus({ value: 50 })).toBe('progressing');
    expect(getProgressStatus({ value: 100 })).toBe('complete');
  });

  it('progress.root: exposes role and aria values', () => {
    const props = getProgressRootProps({ value: 40 }, { labelledBy: 'label' });
    expect(props.role).toBe('progressbar');
    expect(props['aria-valuemin']).toBe(0);
    expect(props['aria-valuemax']).toBe(100);
    expect(props['aria-valuenow']).toBe(40);
    expect(props['aria-labelledby']).toBe('label');
    expect(props['data-state']).toBe('progressing');
  });

  it('progress.indeterminate: omits aria-valuenow', () => {
    expect(getProgressRootProps({ value: null })['aria-valuenow']).toBeUndefined();
    expect(getProgressTrackProps({ value: null })['data-state']).toBe('indeterminate');
  });
});
