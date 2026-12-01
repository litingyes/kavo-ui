import * as React from 'react';
import { createPortal } from 'react-dom';

export const PORTAL_ROOT_ATTRIBUTE = 'data-kavo-portal-root';

let portalRoot: HTMLElement | null = null;

export function getPortalRoot(): HTMLElement | null {
  if (typeof document === 'undefined') return null;

  if (portalRoot?.isConnected) return portalRoot;

  portalRoot = document.querySelector<HTMLElement>(`[${PORTAL_ROOT_ATTRIBUTE}]`);
  if (!portalRoot) {
    portalRoot = document.createElement('div');
    portalRoot.setAttribute(PORTAL_ROOT_ATTRIBUTE, '');
    document.body.appendChild(portalRoot);
  }
  return portalRoot;
}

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

/** @internal Test helper. */
export function __resetPortalRootForTests(): void {
  portalRoot?.remove();
  portalRoot = null;
}
