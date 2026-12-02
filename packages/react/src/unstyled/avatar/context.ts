import type { AvatarStatus } from '@kavo-ui/primitives';
import * as React from 'react';

export interface AvatarContextValue {
  status: AvatarStatus;
  setStatus: (status: AvatarStatus) => void;
  delayMs: number;
}

export const AvatarContext = React.createContext<AvatarContextValue | null>(null);

export function useAvatarContext(part: string): AvatarContextValue {
  const context = React.useContext(AvatarContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <Avatar.Root>.`);
  return context;
}
