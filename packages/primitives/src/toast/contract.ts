export interface ToastState {
  open: boolean;
  paused?: boolean;
}

export interface ToastPartProps {
  role: 'status';
  'aria-live': 'polite';
  'aria-atomic': 'true';
  'data-kavo-toast': '';
  'data-state': 'open' | 'closed';
  'data-paused'?: '';
}

export function getToastProps(state: ToastState): ToastPartProps {
  return {
    role: 'status',
    'aria-live': 'polite',
    'aria-atomic': 'true',
    'data-kavo-toast': '',
    'data-state': state.open ? 'open' : 'closed',
    'data-paused': state.paused ? '' : undefined,
  };
}

export function getToastTitleProps(): { 'data-kavo-toast-title': '' } {
  return { 'data-kavo-toast-title': '' };
}

export function getToastDescriptionProps(): { 'data-kavo-toast-description': '' } {
  return { 'data-kavo-toast-description': '' };
}

export function getToastCloseProps(): {
  type: 'button';
  'aria-label': string;
  'data-kavo-toast-close': '';
} {
  return { type: 'button', 'aria-label': 'Dismiss notification', 'data-kavo-toast-close': '' };
}

export function getToastActionProps(): {
  type: 'button';
  'data-kavo-toast-action': '';
} {
  return { type: 'button', 'data-kavo-toast-action': '' };
}

export function getToastViewportProps(): { 'data-kavo-toast-viewport': '' } {
  return { 'data-kavo-toast-viewport': '' };
}
