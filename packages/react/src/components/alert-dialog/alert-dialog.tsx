import {
  AlertDialogBackdrop as PrimitiveAlertDialogBackdrop,
  AlertDialogClose as PrimitiveAlertDialogClose,
  AlertDialogContent as PrimitiveAlertDialogContent,
  AlertDialogDescription as PrimitiveAlertDialogDescription,
  AlertDialogPortal as PrimitiveAlertDialogPortal,
  AlertDialogRoot as PrimitiveAlertDialogRoot,
  AlertDialogTitle as PrimitiveAlertDialogTitle,
  AlertDialogTrigger as PrimitiveAlertDialogTrigger,
  AlertDialogViewport as PrimitiveAlertDialogViewport,
  type AlertDialogBackdropProps as PrimitiveAlertDialogBackdropProps,
  type AlertDialogCloseProps as PrimitiveAlertDialogCloseProps,
  type AlertDialogContentProps as PrimitiveAlertDialogContentProps,
  type AlertDialogDescriptionProps as PrimitiveAlertDialogDescriptionProps,
  type AlertDialogPortalProps as PrimitiveAlertDialogPortalProps,
  type AlertDialogRootProps as PrimitiveAlertDialogRootProps,
  type AlertDialogTitleProps as PrimitiveAlertDialogTitleProps,
  type AlertDialogTriggerProps as PrimitiveAlertDialogTriggerProps,
  type AlertDialogViewportProps as PrimitiveAlertDialogViewportProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type AlertDialogRootProps = PrimitiveAlertDialogRootProps;
export const AlertDialogRoot = PrimitiveAlertDialogRoot;

export type AlertDialogTriggerProps = PrimitiveAlertDialogTriggerProps;
export const AlertDialogTrigger = PrimitiveAlertDialogTrigger;

export type AlertDialogPortalProps = PrimitiveAlertDialogPortalProps;
export const AlertDialogPortal = PrimitiveAlertDialogPortal;

export type AlertDialogBackdropProps = PrimitiveAlertDialogBackdropProps;
export const AlertDialogBackdrop = PrimitiveAlertDialogBackdrop;

export type AlertDialogViewportProps = PrimitiveAlertDialogViewportProps;
export const AlertDialogViewport = PrimitiveAlertDialogViewport;

export type AlertDialogTitleProps = PrimitiveAlertDialogTitleProps;
export const AlertDialogTitle = PrimitiveAlertDialogTitle;

export type AlertDialogDescriptionProps = PrimitiveAlertDialogDescriptionProps;
export const AlertDialogDescription = PrimitiveAlertDialogDescription;

export type AlertDialogCloseProps = PrimitiveAlertDialogCloseProps;
export const AlertDialogClose = PrimitiveAlertDialogClose;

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
