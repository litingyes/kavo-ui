import * as React from 'react';

export interface DialogContextValue {
  open: boolean;
  present: boolean;
  setOpen: (open: boolean) => void;
  modal: boolean;
  closeOnEscape: boolean;
  closeOnOutsidePress: boolean;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  contentId: string;
  titleId: string;
  descriptionId: string;
  hasTitle: boolean;
  hasDescription: boolean;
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
