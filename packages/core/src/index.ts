export {
  useControllableState,
  type UseControllableStateOptions,
} from './state/use-controllable-state';
export {
  composeEventHandlers,
  type ComposeEventHandlersOptions,
  type EventHandler,
  type EventLike,
} from './events/compose-event-handlers';
export { mergeRefs, useComposedRefs, type PossibleRef } from './refs/merge-refs';
export { useStableId } from './id/use-stable-id';
export { useIsomorphicLayoutEffect } from './dom/use-isomorphic-layout-effect';
export { FOCUSABLE_SELECTOR, getFirstFocusable, getFocusableElements } from './dom/focusable';
export { getCollectionItems, type CollectionItem } from './dom/collection';
export { useFocusScope, type UseFocusScopeOptions } from './focus/use-focus-scope';
export {
  registerLayer,
  type DismissReason,
  type LayerOptions,
  __getLayerCountForTests,
  __getModalCountForTests,
  __resetLayerStackForTests,
} from './layer/layer-manager';
export { useLayer, type UseLayerOptions } from './layer/use-layer';
export {
  getPortalRoot,
  Portal,
  PORTAL_ROOT_ATTRIBUTE,
  type PortalProps,
  __resetPortalRootForTests,
} from './layer/portal';
export {
  lockScroll,
  unlockScroll,
  useScrollLock,
  __getScrollLockCountForTests,
  __resetScrollLockForTests,
} from './layer/scroll-lock';
export { usePresence, type UsePresenceOptions } from './presence/use-presence';
export {
  useRovingFocus,
  type RovingFocusResult,
  type UseRovingFocusOptions,
} from './roving-focus/use-roving-focus';
export type { DataAttributes } from './types/data-attributes';
