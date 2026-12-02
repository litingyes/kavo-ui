import type { PreviewCardIds, PreviewCardState } from '@kavo-ui/primitives';
import * as React from 'react';

export interface PreviewCardContextValue {
  state: PreviewCardState;
  ids: PreviewCardIds;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  popupRef: React.RefObject<HTMLDivElement | null>;
  hasTitle: boolean;
  hasDescription: boolean;
  setHasTitle: (value: boolean) => void;
  setHasDescription: (value: boolean) => void;
  openNow: () => void;
  openDelayed: () => void;
  closeDelayed: () => void;
  cancelClose: () => void;
}

export const PreviewCardContext = React.createContext<PreviewCardContextValue | null>(null);

export function usePreviewCardContext(part: string): PreviewCardContextValue {
  const context = React.useContext(PreviewCardContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <PreviewCard.Root>.`);
  return context;
}
