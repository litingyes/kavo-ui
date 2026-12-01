import * as React from 'react';
import { createPortal } from 'react-dom';
import { getPortalRoot } from '@kavo-ui/core';

export interface PortalProps {
  children: React.ReactNode;
  container?: HTMLElement | null;
}

/** SSR-safe portal. Renders nothing on the server and after hydration. */
export function Portal({ children, container }: PortalProps): React.ReactPortal | null {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    // Portals must only mount on the client after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const target = container ?? getPortalRoot();
  if (!target) return null;

  return createPortal(children, target);
}
