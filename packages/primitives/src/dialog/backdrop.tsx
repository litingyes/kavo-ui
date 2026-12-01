import type { DataAttributes } from '@kavo-ui/core';
import * as React from 'react';
import { useDialogContext } from './context';

export interface DialogBackdropProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const DialogBackdrop = React.forwardRef<HTMLDivElement, DialogBackdropProps>(
  function DialogBackdrop({ ...props }, ref) {
    const { open, present } = useDialogContext('Dialog.Backdrop');

    if (!open && !present) return null;

    return (
      <div
        ref={ref}
        aria-hidden="true"
        data-kavo-dialog-backdrop=""
        data-state={open ? 'open' : 'closed'}
        {...props}
      />
    );
  },
);

DialogBackdrop.displayName = 'Dialog.Backdrop';
