import type { PointerLike } from '../types';

export type DialogRole = 'dialog' | 'alertdialog';
export type DialogButtonType = 'button' | 'submit' | 'reset';

export interface DialogState {
  open: boolean;
  modal: boolean;
  hasTitle: boolean;
  hasDescription: boolean;
}

export interface DialogIds {
  contentId: string;
  titleId: string;
  descriptionId: string;
}

export function getDialogIds(baseId: string): DialogIds {
  return {
    contentId: `${baseId}-content`,
    titleId: `${baseId}-title`,
    descriptionId: `${baseId}-description`,
  };
}

export interface DialogTriggerPartProps {
  type: DialogButtonType;
  id?: string;
  'aria-haspopup': 'dialog';
  'aria-expanded': 'true' | 'false';
  'aria-controls'?: string;
  'data-kavo-dialog-trigger': '';
  'data-state': 'open' | 'closed';
}

export function getDialogTriggerHandlers({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}): { onClick: (event: PointerLike) => void } {
  return { onClick: () => setOpen(!open) };
}

export function getDialogTriggerProps(
  state: DialogState,
  ids: DialogIds,
  type: DialogButtonType = 'button',
  id?: string,
): DialogTriggerPartProps {
  return {
    type,
    id,
    'aria-haspopup': 'dialog',
    'aria-expanded': state.open ? 'true' : 'false',
    'aria-controls': state.open ? ids.contentId : undefined,
    'data-kavo-dialog-trigger': '',
    'data-state': state.open ? 'open' : 'closed',
  };
}

export interface DialogViewportPartProps {
  'data-kavo-dialog-viewport': '';
}

export function getDialogViewportProps(): DialogViewportPartProps {
  return { 'data-kavo-dialog-viewport': '' };
}

export interface DialogBackdropPartProps {
  'aria-hidden': 'true';
  'data-kavo-dialog-backdrop': '';
  'data-state': 'open' | 'closed';
}

export function getDialogBackdropProps(state: DialogState): DialogBackdropPartProps {
  return {
    'aria-hidden': 'true',
    'data-kavo-dialog-backdrop': '',
    'data-state': state.open ? 'open' : 'closed',
  };
}

export interface DialogContentOptions {
  role?: DialogRole;
  ariaLabel?: string;
}

export interface DialogContentPartProps {
  role: DialogRole;
  id: string;
  'aria-modal'?: 'true';
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-label'?: string;
  tabIndex: number;
  'data-kavo-dialog-content': '';
  'data-state': 'open' | 'closed';
}

/**
 * The dialog is named by `Dialog.Title` when present, otherwise by
 * `aria-label`. `aria-modal` is only emitted for modal dialogs; a non-modal
 * dialog must stay reachable by assistive technology.
 */
export function getDialogContentProps(
  state: DialogState,
  ids: DialogIds,
  options: DialogContentOptions = {},
): DialogContentPartProps {
  return {
    role: options.role ?? 'dialog',
    id: ids.contentId,
    'aria-modal': state.modal ? 'true' : undefined,
    'aria-labelledby': state.hasTitle ? ids.titleId : undefined,
    'aria-describedby': state.hasDescription ? ids.descriptionId : undefined,
    'aria-label': options.ariaLabel,
    tabIndex: -1,
    'data-kavo-dialog-content': '',
    'data-state': state.open ? 'open' : 'closed',
  };
}

export interface DialogTitlePartProps {
  id: string;
  'data-kavo-dialog-title': '';
}

export function getDialogTitleProps(ids: DialogIds, id?: string): DialogTitlePartProps {
  return { id: id ?? ids.titleId, 'data-kavo-dialog-title': '' };
}

export interface DialogDescriptionPartProps {
  id: string;
  'data-kavo-dialog-description': '';
}

export function getDialogDescriptionProps(ids: DialogIds, id?: string): DialogDescriptionPartProps {
  return { id: id ?? ids.descriptionId, 'data-kavo-dialog-description': '' };
}

export interface DialogClosePartProps {
  type: DialogButtonType;
  'data-kavo-dialog-close': '';
}

export function getDialogCloseHandlers({ setOpen }: { setOpen: (open: boolean) => void }): {
  onClick: (event: PointerLike) => void;
} {
  return { onClick: () => setOpen(false) };
}

export function getDialogCloseProps(type: DialogButtonType = 'button'): DialogClosePartProps {
  return { type, 'data-kavo-dialog-close': '' };
}

/** Whether a part that only exists while open or animating out should render. */
export function isDialogPresent(state: { open: boolean; present: boolean }): boolean {
  return state.open || state.present;
}
