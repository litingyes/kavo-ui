import type { ScrollAreaMetrics } from '@kavo-ui/primitives';
import * as React from 'react';

export interface ScrollAreaContextValue {
  metrics: ScrollAreaMetrics;
  setMetrics: (metrics: ScrollAreaMetrics) => void;
  viewportRef: React.RefObject<HTMLDivElement | null>;
}

export const ScrollAreaContext = React.createContext<ScrollAreaContextValue | null>(null);

export function useScrollAreaContext(part: string): ScrollAreaContextValue {
  const context = React.useContext(ScrollAreaContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <ScrollArea.Root>.`);
  return context;
}
