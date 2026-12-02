import type { ProgressState } from '@kavo-ui/primitives';
import * as React from 'react';

export interface ProgressContextValue {
  state: ProgressState;
  labelId: string;
  setHasLabel: (value: boolean) => void;
}

export const ProgressContext = React.createContext<ProgressContextValue | null>(null);

export function useProgressContext(part: string): ProgressContextValue {
  const context = React.useContext(ProgressContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <Progress.Root>.`);
  return context;
}
