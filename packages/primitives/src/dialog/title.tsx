import type { DataAttributes } from '@kavo-ui/core';
import { useIsomorphicLayoutEffect } from '@kavo-ui/core';
import * as React from 'react';
import { useDialogContext } from './context';

export interface DialogTitleProps
  extends React.HTMLAttributes<HTMLHeadingElement>, DataAttributes {}

export const DialogTitle = React.forwardRef<HTMLHeadingElement, DialogTitleProps>(
  function DialogTitle({ id, children, ...props }, ref) {
    const { titleId, setHasTitle } = useDialogContext('Dialog.Title');

    useIsomorphicLayoutEffect(() => {
      setHasTitle(true);
      return () => setHasTitle(false);
    }, [setHasTitle]);

    return (
      <h2 ref={ref} id={id ?? titleId} data-kavo-dialog-title="" {...props}>
        {children}
      </h2>
    );
  },
);

DialogTitle.displayName = 'Dialog.Title';
