import type { CollapsibleState } from '@kavo-ui/primitives';
import * as React from 'react';

export interface CollapsibleContextValue {
  state: CollapsibleState;
  setOpen: (open: boolean) => void;
  ids: { triggerId: string; panelId: string };
  keepMounted: boolean;
  hiddenUntilFound: boolean;
}

export const CollapsibleContext = React.createContext<CollapsibleContextValue | null>(null);

export function useCollapsibleContext(part: string): CollapsibleContextValue {
  const context = React.useContext(CollapsibleContext);
  if (!context) {
    throw new Error(`[kavo] ${part} must be rendered inside <Collapsible.Root>.`);
  }
  return context;
}
