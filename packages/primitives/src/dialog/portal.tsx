import { Portal } from '@kavo-ui/core';
import type * as React from 'react';
import { useDialogContext } from './context';

export interface DialogPortalProps {
  children?: React.ReactNode;
  container?: HTMLElement | null;
}

export function DialogPortal({
  children,
  container,
}: DialogPortalProps): React.ReactElement | null {
  const { open, present } = useDialogContext('Dialog.Portal');

  if (!open && !present) return null;

  return <Portal container={container}>{children}</Portal>;
}
