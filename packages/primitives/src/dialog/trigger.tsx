import type { DataAttributes } from '@kavo-ui/core';
import { composeEventHandlers, useComposedRefs } from '@kavo-ui/core';
import * as React from 'react';
import { useDialogContext } from './context';

export interface DialogTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, DataAttributes {}

export const DialogTrigger = React.forwardRef<HTMLButtonElement, DialogTriggerProps>(
  function DialogTrigger({ type = 'button', onClick, ...props }, ref) {
    const { open, setOpen, triggerRef, contentId } = useDialogContext('Dialog.Trigger');
    const mergedRef = useComposedRefs(ref, triggerRef);

    const handleClick = React.useCallback(() => {
      setOpen(!open);
    }, [open, setOpen]);

    return (
      <button
        ref={mergedRef}
        type={type}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? contentId : undefined}
        data-kavo-dialog-trigger=""
        data-state={open ? 'open' : 'closed'}
        onClick={composeEventHandlers(onClick, handleClick)}
        {...props}
      />
    );
  },
);

DialogTrigger.displayName = 'Dialog.Trigger';
