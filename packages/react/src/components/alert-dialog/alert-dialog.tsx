import {
  AlertDialogPortal as PrimitiveAlertDialogPortal,
  AlertDialogRoot as PrimitiveAlertDialogRoot,
  AlertDialogContent as PrimitiveAlertDialogContent,
  type AlertDialogContentProps as PrimitiveAlertDialogContentProps,
  type AlertDialogPortalProps as PrimitiveAlertDialogPortalProps,
  type AlertDialogRootProps as PrimitiveAlertDialogRootProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';
import {
  DialogBackdrop,
  DialogClose,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  DialogViewport,
  type DialogBackdropProps,
  type DialogCloseProps,
  type DialogDescriptionProps,
  type DialogTitleProps,
  type DialogTriggerProps,
  type DialogViewportProps,
} from '../dialog';

export type AlertDialogRootProps = PrimitiveAlertDialogRootProps;
export const AlertDialogRoot = PrimitiveAlertDialogRoot;

export type AlertDialogTriggerProps = DialogTriggerProps;
export const AlertDialogTrigger = DialogTrigger;

export type AlertDialogPortalProps = PrimitiveAlertDialogPortalProps;
export const AlertDialogPortal = PrimitiveAlertDialogPortal;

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

export type AlertDialogContentProps = PrimitiveAlertDialogContentProps;

export const AlertDialogContent = React.forwardRef<HTMLDivElement, AlertDialogContentProps>(
  function AlertDialogContent({ className, ...props }, ref) {
    return (
      <PrimitiveAlertDialogContent
        ref={ref}
        className={cx('kavo-dialog-content', 'kavo-alert-dialog-content', className)}
        {...props}
      />
    );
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
};
