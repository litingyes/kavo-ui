import type { SwitchState } from '@kavo-ui/primitives';
import * as React from 'react';

export interface SwitchContextValue {
  state: SwitchState;
}

export const SwitchContext = React.createContext<SwitchContextValue | null>(null);

export function useSwitchContext(part: string): SwitchContextValue {
  const context = React.useContext(SwitchContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <Switch.Root>.`);
  return context;
}
