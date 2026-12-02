import { describe, expect, it } from 'vitest';
import {
  getToggleGroupRootProps,
  getToggleRootProps,
  normalizeToggleGroupValue,
  serializeToggleGroupValue,
  toggleGroupValue,
} from './contract';

describe('toggle contract', () => {
  it('toggle.state: exposes aria-pressed and data-state', () => {
    const pressed = getToggleRootProps({ pressed: true });
    expect(pressed.type).toBe('button');
    expect(pressed['aria-pressed']).toBe('true');
    expect(pressed['data-state']).toBe('pressed');
    expect(pressed['data-pressed']).toBe('');

    const unpressed = getToggleRootProps({ pressed: false, disabled: true });
    expect(unpressed['aria-pressed']).toBe('false');
    expect(unpressed['data-state']).toBe('unpressed');
    expect(unpressed['data-disabled']).toBe('');
  });

  it('toggle-group.state: exposes orientation and disabled', () => {
    const props = getToggleGroupRootProps({ orientation: 'vertical', disabled: true });
    expect(props.role).toBe('group');
    expect(props['data-orientation']).toBe('vertical');
    expect(props['data-disabled']).toBe('');
    expect(props['data-kavo-toggle-group']).toBe('');
  });

  it('toggle-group.value: normalizes single and multiple values', () => {
    expect(normalizeToggleGroupValue(undefined, false)).toEqual([]);
    expect(normalizeToggleGroupValue('a', false)).toEqual(['a']);
    expect(normalizeToggleGroupValue('a', true)).toEqual(['a']);
    expect(normalizeToggleGroupValue(['a', 'b'], false)).toEqual(['a']);
    expect(normalizeToggleGroupValue(['a', 'b'], true)).toEqual(['a', 'b']);

    expect(serializeToggleGroupValue([], false)).toBe('');
    expect(serializeToggleGroupValue(['a'], false)).toBe('a');
    expect(serializeToggleGroupValue(['a', 'b'], true)).toEqual(['a', 'b']);
  });

  it('toggle-group.toggle: supports single and multiple selection', () => {
    expect(toggleGroupValue([], 'a', true, false)).toEqual(['a']);
    expect(toggleGroupValue(['a'], 'b', true, false)).toEqual(['b']);
    expect(toggleGroupValue(['a'], 'a', false, false)).toEqual([]);

    expect(toggleGroupValue([], 'a', true, true)).toEqual(['a']);
    expect(toggleGroupValue(['a'], 'b', true, true)).toEqual(['a', 'b']);
    expect(toggleGroupValue(['a', 'b'], 'a', false, true)).toEqual(['b']);
  });
});
