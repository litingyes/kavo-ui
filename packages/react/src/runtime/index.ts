/**
 * React bindings for the framework-neutral kernel. Kept internal to the
 * package: consumers use `@kavo-ui/react` or `@kavo-ui/react/unstyled`.
 */
export { mergeRefs, useComposedRefs, type PossibleRef } from './merge-refs';
export { Portal, type PortalProps } from './portal';
export { useControllableState, type UseControllableStateOptions } from './use-controllable-state';
export { useFocusScope, type UseFocusScopeOptions } from './use-focus-scope';
export { useIsomorphicLayoutEffect } from './use-isomorphic-layout-effect';
export { useLayer, type UseLayerOptions } from './use-layer';
export { usePresence, type UsePresenceOptions } from './use-presence';
export {
  useRovingFocus,
  type RovingFocusResult,
  type UseRovingFocusOptions,
} from './use-roving-focus';
export { useScrollLock } from './use-scroll-lock';
export { useStableId } from './use-stable-id';
export * from './use-position';
export * from './use-popup';
export * from './use-hover';
