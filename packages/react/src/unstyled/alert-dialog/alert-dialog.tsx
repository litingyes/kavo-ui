import { getAlertDialogContentProps } from '@kavo-ui/primitives';
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogPortal,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
  DialogViewport,
  type DialogBackdropProps,
  type DialogCloseProps,
  type DialogContentProps,
  type DialogDescriptionProps,
  type DialogPortalProps,
  type DialogRootProps,
  type DialogTitleProps,
  type DialogTriggerProps,
  type DialogViewportProps,
} from '../dialog';
import * as React from 'react';
import { useDialogContext } from '../dialog/context';

export type AlertDialogRootProps = Omit<DialogRootProps, 'role'>;

export function AlertDialogRoot({
  closeOnOutsidePress = false,
  ...props
}: AlertDialogRootProps): React.ReactElement {
  return <DialogRoot closeOnOutsidePress={closeOnOutsidePress} {...props} />;
}

export type AlertDialogTriggerProps = DialogTriggerProps;
export const AlertDialogTrigger = DialogTrigger;
export type AlertDialogPortalProps = DialogPortalProps;
export const AlertDialogPortal = DialogPortal;
export type AlertDialogBackdropProps = DialogBackdropProps;
export const AlertDialogBackdrop = DialogBackdrop;
export type AlertDialogViewportProps = DialogViewportProps;
export const AlertDialogViewport = DialogViewport;
export type AlertDialogTitleProps = DialogTitleProps;
export const AlertDialogTitle = DialogTitle;
export type AlertDialogDescriptionProps = DialogDescriptionProps;
export const AlertDialogDescription = DialogDescription;
export type AlertDialogCloseProps = DialogCloseProps;
export const AlertDialogClose = DialogClose;

export type AlertDialogContentProps = Omit<DialogContentProps, 'role'>;

export const AlertDialogContent = React.forwardRef<HTMLDivElement, AlertDialogContentProps>(
  function AlertDialogContent(props, ref) {
    const { state } = useDialogContext('AlertDialog.Content');
    return <DialogContent ref={ref} {...getAlertDialogContentProps(state)} {...props} />;
  },
);

AlertDialogContent.displayName = 'AlertDialog.Content';

export const AlertDialog = {
  Root: AlertDialogRoot,
  Trigger: AlertDialogTrigger,
  Portal: AlertDialogPortal,
  Backdrop: AlertDialogBackdrop,
  Viewport: AlertDialogViewport,
  Content: AlertDialogContent,
  Title: AlertDialogTitle,
  Description: AlertDialogDescription,
  Close: AlertDialogClose,
  Dialog,
};
