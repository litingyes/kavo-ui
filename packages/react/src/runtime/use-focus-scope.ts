import * as React from 'react';
import { useIsomorphicLayoutEffect } from './use-isomorphic-layout-effect';
import { createFocusScope, type FocusScopeController } from '@kavo-ui/core';

export interface UseFocusScopeOptions {
  active: boolean;
  nodeRef: React.RefObject<HTMLElement | null>;
  initialFocusRef?: React.RefObject<HTMLElement | null>;
  restoreFocusRef?: React.RefObject<HTMLElement | null>;
  restoreFocus?: boolean;
}

/**
 * React binding for the focus-scope controller. The controller owns all
 * behavior; this hook only maps React lifecycle onto activate/deactivate.
 */
export function useFocusScope({
  active,
  nodeRef,
  initialFocusRef,
  restoreFocusRef,
  restoreFocus = true,
}: UseFocusScopeOptions): void {
  const controllerRef = React.useRef<FocusScopeController | null>(null);

  useIsomorphicLayoutEffect(() => {
    // Create in the effect: refs must not be written during render.
    controllerRef.current ??= createFocusScope({ getContainer: () => nodeRef.current });
    const controller = controllerRef.current;

    if (active) {
      return controller.activate({
        initialFocus: initialFocusRef?.current,
        restoreFocusTarget: restoreFocusRef?.current,
      });
    }

    controller.deactivate(restoreFocus);
  }, [active, nodeRef, initialFocusRef, restoreFocusRef, restoreFocus]);
}
