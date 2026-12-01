import type { DataAttributes } from '@kavo-ui/core';
import { useComposedRefs, useFocusScope, useLayer, usePresence } from '@kavo-ui/core';
import * as React from 'react';
import { useDialogContext } from './context';

export interface DialogContentProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'role'>, DataAttributes {
  role?: 'dialog' | 'alertdialog';
  initialFocusRef?: React.RefObject<HTMLElement | null>;
  onEscapeKeyDown?: (event: KeyboardEvent) => void;
  onPointerDownOutside?: (event: PointerEvent) => void;
}

function isDev(): boolean {
  return typeof process !== 'undefined' && process.env.NODE_ENV !== 'production';
}

export const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
  function DialogContent(
    {
      role = 'dialog',
      initialFocusRef,
      onEscapeKeyDown,
      onPointerDownOutside,
      'aria-label': ariaLabel,
      ...props
    },
    ref,
  ) {
    const {
      open,
      present,
      setOpen,
      modal,
      closeOnEscape,
      closeOnOutsidePress,
      triggerRef,
      contentId,
      titleId,
      descriptionId,
      hasTitle,
      hasDescription,
      onExitComplete,
    } = useDialogContext('Dialog.Content');

    const contentRef = React.useRef<HTMLDivElement>(null);
    const mergedRef = useComposedRefs(ref, contentRef);
    const hasTitleRef = React.useRef(hasTitle);
    hasTitleRef.current = hasTitle;

    useLayer({
      active: open,
      nodeRef: contentRef,
      triggerRef,
      modal,
      closeOnEscape,
      closeOnOutsidePress,
      onDismiss: () => setOpen(false),
      onEscapeKeyDown,
      onPointerDownOutside,
    });

    useFocusScope({
      active: open,
      nodeRef: contentRef,
      initialFocusRef,
      restoreFocusRef: triggerRef,
    });

    usePresence({
      open,
      nodeRef: contentRef,
      onExitComplete,
    });

    React.useEffect(() => {
      if (!isDev() || !open || hasTitle || ariaLabel) return;

      const timer = window.setTimeout(() => {
        if (!hasTitleRef.current) {
          console.warn(
            '[kavo] Dialog.Content needs an accessible name. Render <Dialog.Title> or pass aria-label.',
          );
        }
      }, 0);

      return () => window.clearTimeout(timer);
    }, [open, hasTitle, ariaLabel]);

    if (!open && !present) return null;

    return (
      <div
        ref={mergedRef}
        role={role}
        id={contentId}
        aria-modal={modal || undefined}
        aria-labelledby={hasTitle ? titleId : undefined}
        aria-describedby={hasDescription ? descriptionId : undefined}
        aria-label={ariaLabel}
        tabIndex={-1}
        data-kavo-dialog-content=""
        data-state={open ? 'open' : 'closed'}
        {...props}
      />
    );
  },
);

DialogContent.displayName = 'Dialog.Content';
