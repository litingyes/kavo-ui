import { describe, expect, it } from 'vitest';
import { getAvatarFallbackProps, getAvatarImageProps, getAvatarRootProps } from './contract';

describe('avatar contract', () => {
  it('avatar.root: exposes the loading status', () => {
    expect(getAvatarRootProps({ status: 'loading' })).toStrictEqual({
      'data-kavo-avatar': '',
      'data-status': 'loading',
    });
  });

  it('avatar.image: hides a failed image from assistive technology', () => {
    expect(getAvatarImageProps({ status: 'loaded' })['aria-hidden']).toBeUndefined();
    expect(getAvatarImageProps({ status: 'error' })['aria-hidden']).toBe(true);
  });

  it('avatar.fallback: mirrors the status', () => {
    expect(getAvatarFallbackProps({ status: 'error' })).toStrictEqual({
      'data-kavo-avatar-fallback': '',
      'data-status': 'error',
    });
  });
});
