import { describe, expect, it } from 'vitest';
import { sanitizeIdPart, toDomId } from './dom-id';

describe('toDomId', () => {
  it('strips framework separators from a generated id', () => {
    expect(toDomId(':r1:')).toBe('r1');
  });

  it('prefers an explicit id', () => {
    expect(toDomId(':r1:', 'tabs')).toBe('tabs');
  });
});

describe('sanitizeIdPart', () => {
  it('keeps safe characters', () => {
    expect(sanitizeIdPart('account-settings_2')).toBe('account-settings_2');
  });

  it('replaces characters that break selectors and idrefs', () => {
    expect(sanitizeIdPart('a b/c:1')).toBe('a-b-c-1');
  });
});
