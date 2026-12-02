import type { TooltipIds, TooltipState } from '@kavo-ui/primitives';
import * as React from 'react';

export interface TooltipContextValue {
  state: TooltipState;
  ids: TooltipIds;
  setOpen: (open: boolean) => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  openDelay: number;
  closeDelay: number;
}

export const TooltipContext = React.createContext<TooltipContextValue | null>(null);

export function useTooltipContext(part: string): TooltipContextValue {
  const context = React.useContext(TooltipContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <Tooltip.Root>.`);
  return context;
}
