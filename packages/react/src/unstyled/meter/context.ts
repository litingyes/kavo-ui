import type { MeterState } from '@kavo-ui/primitives';
import * as React from 'react';

export interface MeterContextValue {
  state: MeterState;
  labelId: string;
  setHasLabel: (value: boolean) => void;
}

export const MeterContext = React.createContext<MeterContextValue | null>(null);

export function useMeterContext(part: string): MeterContextValue {
  const context = React.useContext(MeterContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <Meter.Root>.`);
  return context;
}
