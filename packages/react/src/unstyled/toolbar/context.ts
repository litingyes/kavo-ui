import type { ToolbarState } from '@kavo-ui/primitives';
import * as React from 'react';

export interface ToolbarContextValue {
  state: ToolbarState;
  activeValue: string | undefined;
  setActiveValue: (value: string) => void;
}

export const ToolbarContext = React.createContext<ToolbarContextValue | null>(null);

export function useToolbarContext(part: string): ToolbarContextValue {
  const context = React.useContext(ToolbarContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <Toolbar.Root>.`);
  return context;
}
