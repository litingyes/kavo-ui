import { describe, expect, it } from 'vitest';
import {
  clampNumberFieldValue,
  getNumberFieldDecrementProps,
  getNumberFieldIncrementProps,
  getNumberFieldInputKeyDownHandler,
  getNumberFieldInputProps,
  stepNumberFieldValue,
} from './contract';

describe('number-field contract', () => {
  const state = { value: 5, min: 0, max: 10, step: 1 };

  it('number-field.value: clamps outside the range', () => {
    expect(clampNumberFieldValue(state, -2)).toBe(0);
    expect(clampNumberFieldValue(state, 12)).toBe(10);
    expect(stepNumberFieldValue(state, 9, 1)).toBe(10);
  });

  it('number-field.input: exposes the spinbutton role and aria values', () => {
    const props = getNumberFieldInputProps(state, { name: 'count', describedBy: 'hint' });
    expect(props.role).toBe('spinbutton');
    expect(props.type).toBe('text');
    expect(props['aria-valuenow']).toBe(5);
    expect(props['aria-valuemin']).toBe(0);
    expect(props['aria-valuemax']).toBe(10);
    expect(props.name).toBe('count');
    expect(props['aria-describedby']).toBe('hint');
  });

  it('number-field.buttons: disable at the bounds', () => {
    expect(getNumberFieldDecrementProps({ ...state, value: 0 }).disabled).toBe(true);
    expect(getNumberFieldIncrementProps({ ...state, value: 10 }).disabled).toBe(true);
    expect(getNumberFieldIncrementProps(state).disabled).toBe(false);
  });

  it('number-field.keyboard: arrows and page keys step the value', () => {
    const changes: number[] = [];
    const handler = getNumberFieldInputKeyDownHandler(state, (value) => changes.push(value));
    handler({ key: 'ArrowUp', preventDefault: () => {} });
    handler({ key: 'PageDown', preventDefault: () => {} });
    handler({ key: 'Home', preventDefault: () => {} });
    expect(changes).toStrictEqual([6, 0, 0]);
  });
});
