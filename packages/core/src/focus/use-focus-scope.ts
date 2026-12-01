import * as React from 'react';
import { useIsomorphicLayoutEffect } from '../dom/use-isomorphic-layout-effect';
import { getFirstFocusable, getFocusableElements } from '../dom/focusable';

export interface UseFocusScopeOptions {
  active: boolean;
  nodeRef: React.RefObject<HTMLElement | null>;
  initialFocusRef?: React.RefObject<HTMLElement | null>;
  restoreFocusRef?: React.RefObject<HTMLElement | null>;
  restoreFocus?: boolean;
}

/**
 * Move focus into a container, wrap Tab/Shift+Tab, and restore the previous
 * focus when the scope closes. Restore is deferred a microtask so layer
 * cleanup can remove `inert` first.
 */
export function useFocusScope({
  active,
  nodeRef,
  initialFocusRef,
  restoreFocusRef,
  restoreFocus = true,
}: UseFocusScopeOptions): void {
  const previousFocusRef = React.useRef<HTMLElement | null>(null);
  const savedRef = React.useRef(false);
  const activeRef = React.useRef(active);
  useIsomorphicLayoutEffect(() => {
    activeRef.current = active;
  }, [active]);

  useIsomorphicLayoutEffect(() => {
    if (!active) return;

    const node = nodeRef.current;
    if (!node) return;

    if (!savedRef.current) {
      previousFocusRef.current =
        restoreFocusRef?.current ??
        (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      savedRef.current = true;
    }

    if (!node.contains(document.activeElement)) {
      const initial = initialFocusRef?.current ?? getFirstFocusable(node) ?? node;
      if (initial === node && !node.hasAttribute('tabindex')) {
        node.setAttribute('tabindex', '-1');
      }
      initial.focus({ preventScroll: true });
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== 'Tab') return;

      const focusables = getFocusableElements(node);
      if (focusables.length === 0) {
        event.preventDefault();
        node.focus({ preventScroll: true });
        return;
      }

      const first = focusables[0];
      const last = focusables.at(-1);
      if (!first || !last) return;

      const activeElement = document.activeElement;

      if (activeElement === node || !node.contains(activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }

      if (event.shiftKey && activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    node.addEventListener('keydown', handleKeyDown);
    return () => node.removeEventListener('keydown', handleKeyDown);
  }, [active, nodeRef, initialFocusRef, restoreFocusRef]);

  useIsomorphicLayoutEffect(() => {
    if (active) return;
    if (!savedRef.current) return;

    const previous = previousFocusRef.current;
    savedRef.current = false;
    previousFocusRef.current = null;

    if (!restoreFocus || !previous?.isConnected) return;

    queueMicrotask(() => {
      if (activeRef.current) return;
      if (!previous.isConnected) return;
      if (previous.closest('[inert]')) return;
      previous.focus({ preventScroll: true });
    });
  }, [active, restoreFocus]);
}
