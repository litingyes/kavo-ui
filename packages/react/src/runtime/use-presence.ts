import * as React from 'react';
import { useIsomorphicLayoutEffect } from './use-isomorphic-layout-effect';
import { createPresence } from '@kavo-ui/core';

export interface UsePresenceOptions {
  open: boolean;
  nodeRef: React.RefObject<HTMLElement | null>;
  onExitComplete: () => void;
}

/** React binding for the presence controller. */
export function usePresence({ open, nodeRef, onExitComplete }: UsePresenceOptions): void {
  const onExitCompleteRef = React.useRef(onExitComplete);
  useIsomorphicLayoutEffect(() => {
    onExitCompleteRef.current = onExitComplete;
  }, [onExitComplete]);

  React.useEffect(() => {
    if (open) return;
    const presence = createPresence(() => onExitCompleteRef.current());
    return presence.watch(nodeRef.current);
  }, [open, nodeRef]);
}
