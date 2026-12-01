import * as React from 'react';
import { createRovingFocus } from '@kavo-ui/core';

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

/** React binding for the roving-focus controller. */
export function useRovingFocus({
  containerRef,
  orientation = 'horizontal',
  dir = 'ltr',
  loop = true,
  selector,
  onMove,
}: UseRovingFocusOptions): RovingFocusResult {
  const controller = React.useMemo(
    () => createRovingFocus({ orientation, dir, loop, selector, onMove }),
    [orientation, dir, loop, selector, onMove],
  );

  const focusItem = React.useCallback(
    (value: string) => controller.focusItem(containerRef.current, value),
    [controller, containerRef],
  );

  const onKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLElement>) =>
      controller.handleKeyDown(event, containerRef.current),
    [controller, containerRef],
  );

  return { onKeyDown, focusItem };
}
