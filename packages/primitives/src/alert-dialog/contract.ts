import type { DialogIds, DialogState } from '../dialog/contract';

export interface AlertDialogContentPartProps {
  role: 'alertdialog';
  'data-kavo-alert-dialog-content': '';
  'data-state': 'open' | 'closed';
}

/**
 * AlertDialog composes Dialog. The only contract difference is the explicit
 * alertdialog role, which requires a name and description in the dialog body.
 */
export function getAlertDialogContentProps(
  state: Pick<DialogState, 'open'>,
  _ids?: DialogIds,
): AlertDialogContentPartProps {
  return {
    role: 'alertdialog',
    'data-kavo-alert-dialog-content': '',
    'data-state': state.open ? 'open' : 'closed',
  };
}
