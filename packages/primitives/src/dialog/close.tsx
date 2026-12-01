import type { DataAttributes } from '@kavo-ui/core';
import { composeEventHandlers } from '@kavo-ui/core';
import * as React from 'react';
import { useDialogContext } from './context';

export interface DialogCloseProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, DataAttributes {}

export const DialogClose = React.forwardRef<HTMLButtonElement, DialogCloseProps>(
  function DialogClose({ type = 'button', onClick, ...props }, ref) {
    const { setOpen } = useDialogContext('Dialog.Close');

    const handleClick = React.useCallback(() => {
      setOpen(false);
    }, [setOpen]);

    return (
      <button
        ref={ref}
        type={type}
        data-kavo-dialog-close=""
        onClick={composeEventHandlers(onClick, handleClick)}
        {...props}
      />
    );
  },
);

DialogClose.displayName = 'Dialog.Close';
