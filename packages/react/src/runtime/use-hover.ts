import * as React from 'react';

export interface UseHoverOptions {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  openDelay?: number;
  closeDelay?: number;
}

export interface HoverHandlers {
  onPointerEnter: (event: React.PointerEvent) => void;
  onPointerLeave: (event: React.PointerEvent) => void;
  onFocus: (event: React.FocusEvent) => void;
  onBlur: (event: React.FocusEvent) => void;
  onKeyDown: (event: React.KeyboardEvent) => void;
}

/** Hover/focus intent with open and close delays. */
export function useHover({
  open,
  onOpenChange,
  openDelay = 200,
  closeDelay = 300,
}: UseHoverOptions): HoverHandlers {
  const timerRef = React.useRef<number | null>(null);

  const clear = React.useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const schedule = React.useCallback(
    (next: boolean, delay: number) => {
      clear();
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        onOpenChange(next);
      }, delay);
    },
    [clear, onOpenChange],
  );

  React.useEffect(() => clear, [clear]);

  return {
    onPointerEnter: (event) => {
      if (event.pointerType === 'touch') return;
      schedule(true, open ? 0 : openDelay);
    },
    onPointerLeave: (event) => {
      if (event.pointerType === 'touch') return;
      schedule(false, closeDelay);
    },
    onFocus: () => {
      schedule(true, 0);
    },
    onBlur: () => {
      schedule(false, 0);
    },
    onKeyDown: (event) => {
      if (event.key === 'Escape' && open) {
        clear();
        onOpenChange(false);
      }
    },
  };
}
