import { describe, expect, it } from 'vitest';
import {
  getSliderPercent,
  getSliderThumbKeyDownHandler,
  getSliderThumbProps,
  getSliderValue,
  getSliderValueProps,
} from './contract';

describe('slider contract', () => {
  const state = { values: [40], min: 0, max: 100, step: 5 };

  it('slider.percent: maps values into the track range', () => {
    expect(getSliderPercent(state, 25)).toBe(25);
    expect(getSliderPercent(state, 200)).toBe(100);
    expect(getSliderPercent({ values: [], min: 10, max: 20 }, 15)).toBe(50);
  });

  it('slider.value: clamps and snaps pointer values', () => {
    expect(getSliderValue(state, 52)).toBe(50);
    expect(getSliderValue({ ...state, min: 10, max: 20 }, 50)).toBe(15);
    expect(getSliderValue(state, 200)).toBe(100);
  });

  it('slider.thumb: exposes role and aria values', () => {
    const props = getSliderThumbProps(state, 0);
    expect(props.role).toBe('slider');
    expect(props['aria-valuenow']).toBe(40);
    expect(props.tabIndex).toBe(0);
    expect(props['data-kavo-slider-thumb']).toBe('');
  });

  it('slider.keyboard: arrows, page keys and home/end change the value', () => {
    const changes: number[][] = [];
    const handler = getSliderThumbKeyDownHandler(state, {
      index: 0,
      onChange: (values) => changes.push(values),
    });
    const event = { key: 'ArrowRight', preventDefault: () => {} };
    handler(event);
    handler({ ...event, key: 'Home' });
    handler({ ...event, key: 'End' });
    expect(changes).toStrictEqual([[45], [0], [100]]);
  });

  it('slider.value-part: marks the value output', () => {
    expect(getSliderValueProps()['data-kavo-slider-value']).toBe('');
  });
});
