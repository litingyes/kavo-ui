export type AvatarStatus = 'idle' | 'loading' | 'loaded' | 'error';

export interface AvatarState {
  status: AvatarStatus;
}

export interface AvatarRootPartProps {
  'data-kavo-avatar': '';
  'data-status': AvatarStatus;
}

export function getAvatarRootProps(state: AvatarState): AvatarRootPartProps {
  return {
    'data-kavo-avatar': '',
    'data-status': state.status,
  };
}

export interface AvatarImagePartProps {
  'data-kavo-avatar-image': '';
  'data-status': AvatarStatus;
  'aria-hidden'?: true;
}

export function getAvatarImageProps(state: AvatarState): AvatarImagePartProps {
  return {
    'data-kavo-avatar-image': '',
    'data-status': state.status,
    'aria-hidden': state.status === 'error' ? true : undefined,
  };
}

export interface AvatarFallbackPartProps {
  'data-kavo-avatar-fallback': '';
  'data-status': AvatarStatus;
}

export function getAvatarFallbackProps(state: AvatarState): AvatarFallbackPartProps {
  return {
    'data-kavo-avatar-fallback': '',
    'data-status': state.status,
  };
}
