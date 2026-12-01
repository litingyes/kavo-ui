import * as React from 'react';
import { getCollectionItems } from '../dom/collection';

export interface UseRovingFocusOptions {
  containerRef: React.RefObject<HTMLElement | null>;
  orientation?: 'horizontal' | 'vertical';
  dir?: 'ltr' | 'rtl';
  loop?: boolean;
  selector?: string;
  onMove?: (value: string, element: HTMLElement) => void;
}

export interface RovingFocusResult {
  onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => void;
  focusItem: (value: string) => void;
}

function clamp(index: number, length: number): number {
  return Math.max(0, Math.min(length - 1, index));
}

/**
 * Arrow/Home/End navigation over a DOM collection. The component decides
 * whether moving focus also activates the item.
 */
export function useRovingFocus({
  containerRef,
  orientation = 'horizontal',
  dir = 'ltr',
  loop = true,
  selector,
  onMove,
}: UseRovingFocusOptions): RovingFocusResult {
  const focusItem = React.useCallback(
    (value: string) => {
      const items = getCollectionItems(containerRef.current, selector);
      items.find((item) => item.value === value)?.element.focus();
    },
    [containerRef, selector],
  );

  const onKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLElement>) => {
      const items = getCollectionItems(containerRef.current, selector).filter(
        (item) => !item.disabled,
      );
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
          nextIndex = (currentIndex < 0 ? 0 : currentIndex) + visualStep * direction;
        }
      } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        nextIndex = (currentIndex < 0 ? 0 : currentIndex) + (event.key === 'ArrowDown' ? 1 : -1);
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
    },
    [containerRef, orientation, dir, loop, selector, onMove],
  );

  return { onKeyDown, focusItem };
}
