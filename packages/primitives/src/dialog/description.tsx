import type { DataAttributes } from '@kavo-ui/core';
import { useIsomorphicLayoutEffect } from '@kavo-ui/core';
import * as React from 'react';
import { useDialogContext } from './context';

export interface DialogDescriptionProps
  extends React.HTMLAttributes<HTMLParagraphElement>, DataAttributes {}

export const DialogDescription = React.forwardRef<HTMLParagraphElement, DialogDescriptionProps>(
  function DialogDescription({ id, ...props }, ref) {
    const { descriptionId, setHasDescription } = useDialogContext('Dialog.Description');

    useIsomorphicLayoutEffect(() => {
      setHasDescription(true);
      return () => setHasDescription(false);
    }, [setHasDescription]);

    return <p ref={ref} id={id ?? descriptionId} data-kavo-dialog-description="" {...props} />;
  },
);

DialogDescription.displayName = 'Dialog.Description';
