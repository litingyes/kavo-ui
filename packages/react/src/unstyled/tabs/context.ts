import * as React from 'react';
import type { TabsActivationMode, TabsState } from '@kavo-ui/primitives';

export type { TabsActivationMode, TabsDirection, TabsOrientation } from '@kavo-ui/primitives';

export interface TabsContextValue {
  state: TabsState;
  setValue: (value: string) => void;
  activationMode: TabsActivationMode;
}

export const TabsContext = React.createContext<TabsContextValue | null>(null);

export function useTabsContext(part: string): TabsContextValue {
  const context = React.useContext(TabsContext);
  if (!context) {
    throw new Error(`[kavo] ${part} must be rendered inside <Tabs.Root>.`);
  }
  return context;
}
