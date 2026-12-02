import type { PopoverIds, PopoverState } from '@kavo-ui/primitives';
import * as React from 'react';

export interface PopoverContextValue {
  state: PopoverState;
  setOpen: (open: boolean) => void;
  present: boolean;
  closeOnEscape: boolean;
  closeOnOutsidePress: boolean;
  ids: PopoverIds;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  popupRef: React.RefObject<HTMLDivElement | null>;
  hasTitle: boolean;
  hasDescription: boolean;
  setHasTitle: (value: boolean) => void;
  setHasDescription: (value: boolean) => void;
  onExitComplete: () => void;
}

export const PopoverContext = React.createContext<PopoverContextValue | null>(null);

export function usePopoverContext(part: string): PopoverContextValue {
  const context = React.useContext(PopoverContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <Popover.Root>.`);
  return context;
}
