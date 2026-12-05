/**
 * Framework-neutral DOM kernel.
 *
 * Nothing here may import a framework. React bindings live in
 * `@kavo-ui/react` under `src/runtime`.
 */
export {
  composeEventHandlers,
  type ComposeEventHandlersOptions,
  type EventHandler,
  type EventLike,
} from './events/compose-event-handlers';
export type { KeyboardLike } from './types/event-like';
export type { ElementRef } from './types/ref';
export { sanitizeIdPart, toDomId } from './id/dom-id';
export { getDirection, type Direction } from './direction/get-direction';
export { FOCUSABLE_SELECTOR, getFirstFocusable, getFocusableElements } from './dom/focusable';
export { getCollectionItems, type CollectionItem } from './dom/collection';
export {
  createTypeahead,
  type TypeaheadController,
  type TypeaheadItem,
  type TypeaheadOptions,
} from './collection/typeahead';
export {
  createFocusScope,
  type FocusScopeActivateOptions,
  type FocusScopeController,
  type FocusScopeOptions,
} from './focus/focus-scope';
export {
  registerLayer,
  isNodeInLayerAbove,
  type DismissReason,
  type LayerOptions,
  __getLayerCountForTests,
  __getModalCountForTests,
  __resetLayerStackForTests,
} from './layer/layer-manager';
export {
  getPortalRoot,
  PORTAL_ROOT_ATTRIBUTE,
  __resetPortalRootForTests,
} from './layer/portal-root';
export {
  lockScroll,
  unlockScroll,
  __getScrollLockCountForTests,
  __resetScrollLockForTests,
} from './layer/scroll-lock';
export { createPresence, type PresenceController } from './presence/presence';
export {
  createRovingFocus,
  type RovingDirection,
  type RovingFocusController,
  type RovingFocusOptions,
  type RovingOrientation,
} from './roving-focus/roving-focus';
export type { DataAttributes } from './types/data-attributes';
export { someTrue } from './utils/boolean';
export * from './floating/position';
