import * as React from 'react';

export type TabsOrientation = 'horizontal' | 'vertical';
export type TabsActivationMode = 'automatic' | 'manual';
export type TabsDirection = 'ltr' | 'rtl';

export interface TabsContextValue {
  value: string;
  setValue: (value: string) => void;
  orientation: TabsOrientation;
  activationMode: TabsActivationMode;
  dir: TabsDirection;
  baseId: string;
  getTriggerId: (value: string) => string;
  getContentId: (value: string) => string;
}

export const TabsContext = React.createContext<TabsContextValue | null>(null);

export function useTabsContext(part: string): TabsContextValue {
  const context = React.useContext(TabsContext);
  if (!context) {
    throw new Error(`[kavo] ${part} must be rendered inside <Tabs.Root>.`);
  }
  return context;
}

export function sanitizeTabsId(value: string): string {
  return value.replaceAll(/[^a-zA-Z0-9_-]/gu, '-');
}
