import { getFirstFocusable } from '../dom/focusable';
import type { ElementRef } from '../types/ref';
import { getPortalRoot, PORTAL_ROOT_ATTRIBUTE } from './portal-root';
import { lockScroll, unlockScroll } from './scroll-lock';

export type DismissReason = 'escape' | 'outside-press';

export interface LayerOptions {
  nodeRef: ElementRef<HTMLElement | null>;
  triggerRef?: ElementRef<HTMLElement | null>;
  modal?: boolean;
  closeOnEscape?: boolean;
  closeOnOutsidePress?: boolean;
  onDismiss?: (reason: DismissReason) => void;
  onEscapeKeyDown?: (event: KeyboardEvent) => void;
  onPointerDownOutside?: (event: PointerEvent) => void;
  onFocusOutside?: (event: FocusEvent) => void;
}

const layers: LayerOptions[] = [];
const inertedElements = new Set<HTMLElement>();

let modalCount = 0;
let listenersAttached = false;

function topLayer(): LayerOptions | undefined {
  return layers.at(-1);
}

function applyInertBackground(): void {
  if (typeof document === 'undefined') return;

  const portalRoot = document.querySelector<HTMLElement>(`[${PORTAL_ROOT_ATTRIBUTE}]`);
  for (const child of Array.from(document.body.children)) {
    if (!(child instanceof HTMLElement)) continue;
    if (child === portalRoot) continue;
    if (child.hasAttribute('inert')) continue;
    child.setAttribute('inert', '');
    inertedElements.add(child);
  }
}

function releaseInertBackground(): void {
  for (const element of inertedElements) {
    element.removeAttribute('inert');
  }
  inertedElements.clear();
}

function focusIntoLayer(layer: LayerOptions): void {
  const node = layer.nodeRef.current;
  if (!node?.isConnected) return;

  const target = getFirstFocusable(node) ?? node;
  if (target === node && !node.hasAttribute('tabindex')) {
    node.setAttribute('tabindex', '-1');
  }
  target.focus({ preventScroll: true });
}

function handleKeyDown(event: KeyboardEvent): void {
  if (event.key !== 'Escape') return;

  const layer = topLayer();
  if (!layer || layer.closeOnEscape === false || !layer.onDismiss) return;

  layer.onEscapeKeyDown?.(event);
  if (event.defaultPrevented) return;

  event.preventDefault();
  event.stopPropagation();
  layer.onDismiss('escape');
}

function handlePointerDown(event: PointerEvent): void {
  const layer = topLayer();
  if (!layer || layer.closeOnOutsidePress === false || !layer.onDismiss) return;

  const target = event.target;
  if (!(target instanceof Node)) return;

  const node = layer.nodeRef.current;
  if (node?.contains(target)) return;

  const trigger = layer.triggerRef?.current;
  if (trigger?.contains(target)) return;

  layer.onPointerDownOutside?.(event);
  if (event.defaultPrevented) return;

  layer.onDismiss('outside-press');
}

function handleFocusIn(event: FocusEvent): void {
  const layer = topLayer();
  if (!layer?.modal) return;

  const target = event.target;
  const node = layer.nodeRef.current;
  if (!(target instanceof Node) || !node?.isConnected) return;
  if (node.contains(target)) return;

  layer.onFocusOutside?.(event);
  if (event.defaultPrevented) return;

  focusIntoLayer(layer);
}

function attachListeners(): void {
  if (listenersAttached || typeof document === 'undefined') return;
  document.addEventListener('keydown', handleKeyDown);
  document.addEventListener('pointerdown', handlePointerDown, true);
  document.addEventListener('focusin', handleFocusIn, true);
  listenersAttached = true;
}

function detachListeners(): void {
  if (!listenersAttached || typeof document === 'undefined') return;
  document.removeEventListener('keydown', handleKeyDown);
  document.removeEventListener('pointerdown', handlePointerDown, true);
  document.removeEventListener('focusin', handleFocusIn, true);
  listenersAttached = false;
}

/** Register a layer. The topmost layer owns Escape and outside press. */
export function registerLayer(layer: LayerOptions): () => void {
  layers.push(layer);
  attachListeners();

  if (layer.modal) {
    modalCount += 1;
    lockScroll();
    if (modalCount === 1) applyInertBackground();
  }

  let removed = false;
  return () => {
    if (removed) return;
    removed = true;

    const index = layers.indexOf(layer);
    if (index >= 0) layers.splice(index, 1);

    if (layer.modal) {
      modalCount = Math.max(0, modalCount - 1);
      unlockScroll();
      if (modalCount === 0) releaseInertBackground();
    }

    if (layers.length === 0) detachListeners();
  };
}

/**
 * True when `target` sits in an open layer that does not contain `container`.
 *
 * Field uses this to distinguish "focus moved into a portaled popup opened from
 * this field" from "focus left the field". Layers that own the container (the
 * dialog the field is rendered in) do not count.
 */
export function isNodeInLayerAbove(target: Node | null, container: Node | null): boolean {
  if (!target) return false;
  return layers.some((layer) => {
    const node = layer.nodeRef.current;
    if (!node) return false;
    if (container && node.contains(container)) return false;
    return node.contains(target);
  });
}

/** @internal Test helper. */
export function __resetLayerStackForTests(): void {
  const modalLayers = layers.filter((layer) => layer.modal).length;
  layers.length = 0;
  modalCount = 0;
  for (let index = 0; index < modalLayers; index += 1) unlockScroll();
  releaseInertBackground();
  detachListeners();
}

/** @internal Test helper. */
export function __getLayerCountForTests(): number {
  return layers.length;
}

/** @internal Test helper. */
export function __getModalCountForTests(): number {
  return modalCount;
}

/** @internal Test helper. */
export function __isPortalRoot(element: Element): boolean {
  return element === getPortalRoot();
}
