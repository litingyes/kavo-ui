import { getCollectionItems } from '../dom/collection';
import type { KeyboardLike } from '../types/event-like';

export type RovingOrientation = 'horizontal' | 'vertical';
export type RovingDirection = 'ltr' | 'rtl';

export interface RovingFocusOptions {
  orientation?: RovingOrientation;
  dir?: RovingDirection;
  loop?: boolean;
  selector?: string;
  onMove?: (value: string, element: HTMLElement) => void;
}

export interface RovingFocusController {
  handleKeyDown(event: KeyboardLike, container: HTMLElement | null): void;
  focusItem(container: HTMLElement | null, value: string): void;
}

function clamp(index: number, length: number): number {
  return Math.max(0, Math.min(length - 1, index));
}

/**
 * Arrow/Home/End navigation over a DOM collection. The component decides
 * whether moving focus also activates the item.
 */
export function createRovingFocus(options: RovingFocusOptions = {}): RovingFocusController {
  const { orientation = 'horizontal', dir = 'ltr', loop = true, selector, onMove } = options;

  function focusItem(container: HTMLElement | null, value: string): void {
    const items = getCollectionItems(container, selector);
    items.find((item) => item.value === value)?.element.focus();
  }

  function handleKeyDown(event: KeyboardLike, container: HTMLElement | null): void {
    const items = getCollectionItems(container, selector).filter((item) => !item.disabled);
    if (items.length === 0) return;

    const selectorForClosest = selector ?? '[data-kavo-collection-item]';
    const eventTarget = event.target instanceof HTMLElement ? event.target : null;
    const currentElement = eventTarget?.closest<HTMLElement>(selectorForClosest) ?? null;
    const currentIndex = items.findIndex(
      (item) => item.element === currentElement || item.element.contains(currentElement),
    );

    let nextIndex: number | null = null;

    if (orientation === 'horizontal') {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        const visualStep = event.key === 'ArrowRight' ? 1 : -1;
        const direction = dir === 'rtl' ? -1 : 1;
        nextIndex = Math.max(0, currentIndex) + visualStep * direction;
      }
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      nextIndex = Math.max(0, currentIndex) + (event.key === 'ArrowDown' ? 1 : -1);
    }

    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = items.length - 1;
    if (nextIndex === null) return;

    event.preventDefault();
    const resolvedIndex = loop
      ? ((nextIndex % items.length) + items.length) % items.length
      : clamp(nextIndex, items.length);

    const next = items[resolvedIndex];
    if (!next) return;
    next.element.focus();
    onMove?.(next.value, next.element);
  }

  return { handleKeyDown, focusItem };
}
