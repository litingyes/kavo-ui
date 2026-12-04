import { describe, expect, it } from 'vitest';
import {
  getEmptyActionsProps,
  getEmptyDescriptionProps,
  getEmptyMediaProps,
  getEmptyRootProps,
  getEmptyTitleProps,
} from './contract';

describe('empty contract', () => {
  it('empty.announce: exposes a status region only when requested', () => {
    expect(getEmptyRootProps().role).toBeUndefined();
    expect(getEmptyRootProps({ announce: true }).role).toBe('status');
  });

  it('empty.parts: emits every styled part hook and hides decorative media', () => {
    expect(getEmptyRootProps()).toEqual({ 'data-kavo-empty': '', role: undefined });
    expect(getEmptyMediaProps()).toEqual({
      'data-kavo-empty-media': '',
      'aria-hidden': true,
    });
    expect(getEmptyTitleProps()).toEqual({ 'data-kavo-empty-title': '' });
    expect(getEmptyDescriptionProps()).toEqual({ 'data-kavo-empty-description': '' });
    expect(getEmptyActionsProps()).toEqual({ 'data-kavo-empty-actions': '' });
  });
});
