import * as React from 'react';

export interface UsePopupOptions {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  anchorRef: React.RefObject<HTMLElement | null>;
  contentRef: React.RefObject<HTMLElement | null>;
  closeOnEscape?: boolean;
  closeOnOutsidePress?: boolean;
}

/** Non-modal dismiss behavior shared by popover-like surfaces. */
export function usePopup({
  open,
  onOpenChange,
  anchorRef,
  contentRef,
  closeOnEscape = true,
  closeOnOutsidePress = true,
}: UsePopupOptions): void {
  React.useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!closeOnOutsidePress) return;
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (anchorRef.current?.contains(target) || contentRef.current?.contains(target)) return;
      onOpenChange(false);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (!closeOnEscape || event.key !== 'Escape') return;
      onOpenChange(false);
    };

    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, anchorRef, contentRef, closeOnEscape, closeOnOutsidePress, onOpenChange]);
}
