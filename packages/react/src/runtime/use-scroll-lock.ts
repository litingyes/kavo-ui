import { lockScroll, unlockScroll } from '@kavo-ui/core';
import { useIsomorphicLayoutEffect } from './use-isomorphic-layout-effect';

/** Hold a scroll lock for as long as `active` is true. */
export function useScrollLock(active: boolean): void {
  useIsomorphicLayoutEffect(() => {
    if (!active) return;
    lockScroll();
    return () => unlockScroll();
  }, [active]);
}
