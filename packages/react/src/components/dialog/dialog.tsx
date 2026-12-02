import {
  DialogBackdrop as PrimitiveDialogBackdrop,
  DialogClose as PrimitiveDialogClose,
  DialogContent as PrimitiveDialogContent,
  DialogDescription as PrimitiveDialogDescription,
  DialogPortal as PrimitiveDialogPortal,
  DialogRoot as PrimitiveDialogRoot,
  DialogTitle as PrimitiveDialogTitle,
  DialogTrigger as PrimitiveDialogTrigger,
  DialogViewport as PrimitiveDialogViewport,
  type DialogBackdropProps as PrimitiveDialogBackdropProps,
  type DialogCloseProps as PrimitiveDialogCloseProps,
  type DialogContentProps as PrimitiveDialogContentProps,
  type DialogDescriptionProps as PrimitiveDialogDescriptionProps,
  type DialogPortalProps as PrimitiveDialogPortalProps,
  type DialogRootProps as PrimitiveDialogRootProps,
  type DialogTitleProps as PrimitiveDialogTitleProps,
  type DialogTriggerProps as PrimitiveDialogTriggerProps,
  type DialogViewportProps as PrimitiveDialogViewportProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';
import type { ButtonSize, ButtonVariant } from '../button';

export type DialogSize = 'sm' | 'md' | 'lg';

export type DialogRootProps = PrimitiveDialogRootProps;

export const DialogRoot = PrimitiveDialogRoot;

export interface DialogTriggerProps extends PrimitiveDialogTriggerProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const DialogTrigger = React.forwardRef<HTMLButtonElement, DialogTriggerProps>(
  function DialogTrigger({ variant = 'secondary', size = 'md', className, ...props }, ref) {
    return (
      <PrimitiveDialogTrigger
        ref={ref}
        className={cx('kavo-button', 'kavo-dialog-trigger', className)}
        data-variant={variant}
        data-size={size}
        {...props}
      />
    );
  },
);

DialogTrigger.displayName = 'Dialog.Trigger';

export type DialogPortalProps = PrimitiveDialogPortalProps;

export const DialogPortal = PrimitiveDialogPortal;

export type DialogViewportProps = PrimitiveDialogViewportProps;

export const DialogViewport = React.forwardRef<HTMLDivElement, DialogViewportProps>(
  function DialogViewport({ className, ...props }, ref) {
    return (
      <PrimitiveDialogViewport
        ref={ref}
        className={cx('kavo-dialog-viewport', className)}
        {...props}
      />
    );
  },
);

DialogViewport.displayName = 'Dialog.Viewport';

export type DialogBackdropProps = PrimitiveDialogBackdropProps;

export const DialogBackdrop = React.forwardRef<HTMLDivElement, DialogBackdropProps>(
  function DialogBackdrop({ className, ...props }, ref) {
    return (
      <PrimitiveDialogBackdrop
        ref={ref}
        className={cx('kavo-dialog-backdrop', className)}
        {...props}
      />
    );
  },
);

DialogBackdrop.displayName = 'Dialog.Backdrop';

export interface DialogContentProps extends PrimitiveDialogContentProps {
  size?: DialogSize;
}

export const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
  function DialogContent({ size = 'md', className, ...props }, ref) {
    return (
      <PrimitiveDialogContent
        ref={ref}
        className={cx('kavo-dialog-content', className)}
        data-size={size}
        {...props}
      />
    );
  },
);

DialogContent.displayName = 'Dialog.Content';

export type DialogHeaderProps = React.HTMLAttributes<HTMLDivElement>;

export const DialogHeader = React.forwardRef<HTMLDivElement, DialogHeaderProps>(
  function DialogHeader({ className, ...props }, ref) {
    return <div ref={ref} className={cx('kavo-dialog-header', className)} {...props} />;
  },
);

DialogHeader.displayName = 'Dialog.Header';

export type DialogTitleProps = PrimitiveDialogTitleProps;

export const DialogTitle = React.forwardRef<HTMLHeadingElement, DialogTitleProps>(
  function DialogTitle({ className, ...props }, ref) {
    return (
      <PrimitiveDialogTitle ref={ref} className={cx('kavo-dialog-title', className)} {...props} />
    );
  },
);

DialogTitle.displayName = 'Dialog.Title';

export type DialogDescriptionProps = PrimitiveDialogDescriptionProps;

export const DialogDescription = React.forwardRef<HTMLParagraphElement, DialogDescriptionProps>(
  function DialogDescription({ className, ...props }, ref) {
    return (
      <PrimitiveDialogDescription
        ref={ref}
        className={cx('kavo-dialog-description', className)}
        {...props}
      />
    );
  },
);

DialogDescription.displayName = 'Dialog.Description';

export type DialogFooterProps = React.HTMLAttributes<HTMLDivElement>;

export const DialogFooter = React.forwardRef<HTMLDivElement, DialogFooterProps>(
  function DialogFooter({ className, ...props }, ref) {
    return <div ref={ref} className={cx('kavo-dialog-footer', className)} {...props} />;
  },
);

DialogFooter.displayName = 'Dialog.Footer';

export interface DialogCloseProps extends PrimitiveDialogCloseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const DialogClose = React.forwardRef<HTMLButtonElement, DialogCloseProps>(
  function DialogClose({ variant = 'ghost', size = 'md', className, ...props }, ref) {
    return (
      <PrimitiveDialogClose
        ref={ref}
        className={cx('kavo-button', 'kavo-dialog-close', className)}
        data-variant={variant}
        data-size={size}
        {...props}
      />
    );
  },
);

DialogClose.displayName = 'Dialog.Close';

export const Dialog = {
  Root: DialogRoot,
  Trigger: DialogTrigger,
  Portal: DialogPortal,
  Backdrop: DialogBackdrop,
  Viewport: DialogViewport,
  Content: DialogContent,
  Header: DialogHeader,
  Title: DialogTitle,
  Description: DialogDescription,
  Footer: DialogFooter,
  Close: DialogClose,
};
