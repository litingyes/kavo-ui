import type { DialogIds, DialogState } from '../dialog/contract';

export type DrawerSide = 'left' | 'right' | 'top' | 'bottom';

export interface DrawerContentPartProps {
  role: 'dialog';
  'data-kavo-drawer-content': '';
  'data-side': DrawerSide;
  'data-state': 'open' | 'closed';
}

export function getDrawerContentProps(
  state: Pick<DialogState, 'open'>,
  side: DrawerSide,
): DrawerContentPartProps {
  return {
    role: 'dialog',
    'data-kavo-drawer-content': '',
    'data-side': side,
    'data-state': state.open ? 'open' : 'closed',
  };
}

export function getDrawerHandleProps(): {
  'aria-hidden': true;
  'data-kavo-drawer-handle': '';
} {
  return { 'aria-hidden': true, 'data-kavo-drawer-handle': '' };
}

export function getDrawerViewportProps(): { 'data-kavo-drawer-viewport': '' } {
  return { 'data-kavo-drawer-viewport': '' };
}

export function getDrawerBackdropProps(): {
  'data-kavo-drawer-backdrop': '';
} {
  return { 'data-kavo-drawer-backdrop': '' };
}

export type DrawerIds = DialogIds;

export interface DrawerBackdropProps {
  'data-kavo-drawer-backdrop': '';
}

export interface DrawerHandleProps {
  'aria-hidden': true;
  'data-kavo-drawer-handle': '';
}

export interface DrawerViewportProps {
  'data-kavo-drawer-viewport': '';
}
