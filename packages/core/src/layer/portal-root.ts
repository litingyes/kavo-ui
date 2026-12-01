export const PORTAL_ROOT_ATTRIBUTE = 'data-kavo-portal-root';

let portalRoot: HTMLElement | null = null;

/**
 * The single portal container. Layers share it so theme variables and the
 * layer stack stay in one place. SSR-safe: returns null without a document.
 */
export function getPortalRoot(): HTMLElement | null {
  if (typeof document === 'undefined') return null;

  if (portalRoot?.isConnected) return portalRoot;

  portalRoot = document.querySelector<HTMLElement>(`[${PORTAL_ROOT_ATTRIBUTE}]`);
  if (!portalRoot) {
    portalRoot = document.createElement('div');
    portalRoot.setAttribute(PORTAL_ROOT_ATTRIBUTE, '');
    document.body.append(portalRoot);
  }
  return portalRoot;
}

/** @internal Test helper. */
export function __resetPortalRootForTests(): void {
  portalRoot?.remove();
  portalRoot = null;
}
