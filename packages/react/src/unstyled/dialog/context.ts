import type { DialogIds, DialogState } from '@kavo-ui/primitives';
import * as React from 'react';

export interface DialogContextValue {
  state: DialogState;
  present: boolean;
  setOpen: (open: boolean) => void;
  closeOnEscape: boolean;
  closeOnOutsidePress: boolean;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  ids: DialogIds;
  triggerId?: string;
  onOpenChangeComplete?: (open: boolean) => void;
  setHasTitle: (value: boolean) => void;
  setHasDescription: (value: boolean) => void;
  onExitComplete: () => void;
}

export const DialogContext = React.createContext<DialogContextValue | null>(null);

export function useDialogContext(part: string): DialogContextValue {
  const context = React.useContext(DialogContext);
  if (!context) {
    throw new Error(`[kavo] ${part} must be rendered inside <Dialog.Root>.`);
  }
  return context;
}
