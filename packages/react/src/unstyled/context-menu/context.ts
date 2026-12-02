import * as React from 'react';

export interface ContextMenuPoint {
  x: number;
  y: number;
}

export interface ContextMenuPointContextValue {
  point: ContextMenuPoint | null;
  setPoint: (point: ContextMenuPoint) => void;
}

export const ContextMenuPointContext = React.createContext<ContextMenuPointContextValue | null>(
  null,
);

export function useContextMenuPoint(part: string): ContextMenuPointContextValue {
  const context = React.useContext(ContextMenuPointContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <ContextMenu.Root>.`);
  return context;
}
