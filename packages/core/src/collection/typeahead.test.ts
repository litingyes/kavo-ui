import { afterEach, describe, expect, it, vi } from 'vitest';
import { createTypeahead, type TypeaheadItem } from './typeahead';

function item(id: string, text: string, disabled = false): TypeaheadItem {
  const element = document.createElement('div');
  element.id = id;
  element.textContent = text;
  return { element, text, disabled };
}

const items = [
  item('rename', 'Rename'),
  item('duplicate', 'Duplicate'),
  item('archive', 'Archive'),
];

describe('typeahead', () => {
  afterEach(() => vi.useRealTimers());

  it('typeahead.prefix: matches the accumulated prefix', () => {
    const typeahead = createTypeahead();
    expect(typeahead.handleKey({ key: 'd', shiftKey: false }, items)?.id).toBe('duplicate');
    expect(typeahead.handleKey({ key: 'u', shiftKey: false }, items)?.id).toBe('duplicate');
  });

  it('typeahead.reset: clears the prefix after the timeout', () => {
    vi.useFakeTimers();
    const typeahead = createTypeahead({ timeout: 300 });
    expect(typeahead.handleKey({ key: 'r', shiftKey: false }, items)?.id).toBe('rename');
    vi.advanceTimersByTime(300);
    expect(typeahead.handleKey({ key: 'a', shiftKey: false }, items)?.id).toBe('archive');
  });

  it('typeahead.disabled: skips disabled items and ignores non-character keys', () => {
    const typeahead = createTypeahead();
    const withDisabled = [item('rename', 'Rename', true), item('duplicate', 'Duplicate')];
    expect(typeahead.handleKey({ key: 'r', shiftKey: false }, withDisabled)).toBeNull();
    expect(typeahead.handleKey({ key: 'Enter', shiftKey: false }, items)).toBeNull();
    expect(typeahead.handleKey({ key: ' ', shiftKey: false }, items)).toBeNull();
  });
});
