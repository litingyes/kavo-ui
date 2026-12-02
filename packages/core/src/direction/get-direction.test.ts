import { afterEach, describe, expect, it } from 'vitest';
import { getDirection } from './get-direction';

function reset(): void {
  document.documentElement.removeAttribute('dir');
  document.body.innerHTML = '';
}

afterEach(reset);

describe('getDirection', () => {
  it('reads the document direction', () => {
    document.documentElement.dir = 'rtl';
    expect(getDirection()).toBe('rtl');
  });

  it('reads the nearest explicit ancestor', () => {
    const outer = document.createElement('div');
    outer.dir = 'rtl';
    const inner = document.createElement('div');
    outer.append(inner);
    document.body.append(outer);

    expect(getDirection(inner)).toBe('rtl');
  });

  it('lets the nearest direction win', () => {
    const outer = document.createElement('div');
    outer.dir = 'rtl';
    const inner = document.createElement('div');
    inner.dir = 'ltr';
    outer.append(inner);
    document.body.append(outer);

    expect(getDirection(inner)).toBe('ltr');
  });

  it('resolves dir="auto" through the computed style', () => {
    const element = document.createElement('div');
    element.dir = 'auto';
    document.body.append(element);

    // jsdom resolves computed direction to ltr; browsers resolve it from content.
    expect(getDirection(element)).toBe('ltr');
  });

  it('returns ltr when no direction is declared', () => {
    expect(getDirection(null)).toBe('ltr');
  });
});
