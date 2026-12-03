import {
  ToastAction as PrimitiveToastAction,
  ToastClose as PrimitiveToastClose,
  ToastDescription as PrimitiveToastDescription,
  ToastProvider as PrimitiveToastProvider,
  ToastRoot as PrimitiveToastRoot,
  ToastTitle as PrimitiveToastTitle,
  ToastViewport as PrimitiveToastViewport,
  type ToastActionProps as PrimitiveToastActionProps,
  type ToastCloseProps as PrimitiveToastCloseProps,
  type ToastDescriptionProps as PrimitiveToastDescriptionProps,
  type ToastProviderProps as PrimitiveToastProviderProps,
  type ToastRootProps as PrimitiveToastRootProps,
  type ToastTitleProps as PrimitiveToastTitleProps,
  type ToastViewportProps as PrimitiveToastViewportProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export {
  useToast,
  type ToastContextValue,
  type ToastOptions,
  type ToastPromiseContent,
  type ToastPromiseOptions,
  type ToastPromiseResult,
  type ToastRecord,
  type ToastUpdate,
} from '../../unstyled';

export type ToastProviderProps = PrimitiveToastProviderProps;
export const ToastProvider = PrimitiveToastProvider;

export type ToastViewportProps = PrimitiveToastViewportProps;

export const ToastViewport = React.forwardRef<HTMLDivElement, ToastViewportProps>(
  function ToastViewport({ className, ...props }, ref) {
    return (
      <PrimitiveToastViewport
        ref={ref}
        className={cx('kavo-toast-viewport', className)}
        {...props}
      />
    );
  },
);

ToastViewport.displayName = 'Toast.Viewport';

export type ToastRootProps = PrimitiveToastRootProps;

export const ToastRoot = React.forwardRef<HTMLDivElement, ToastRootProps>(function ToastRoot(
  { className, ...props },
  ref,
) {
  return <PrimitiveToastRoot ref={ref} className={cx('kavo-toast', className)} {...props} />;
});

ToastRoot.displayName = 'Toast.Root';

export type ToastTitleProps = PrimitiveToastTitleProps;

export const ToastTitle = React.forwardRef<HTMLDivElement, ToastTitleProps>(function ToastTitle(
  { className, ...props },
  ref,
) {
  return <PrimitiveToastTitle ref={ref} className={cx('kavo-toast-title', className)} {...props} />;
});

ToastTitle.displayName = 'Toast.Title';

export type ToastDescriptionProps = PrimitiveToastDescriptionProps;

export const ToastDescription = React.forwardRef<HTMLDivElement, ToastDescriptionProps>(
  function ToastDescription({ className, ...props }, ref) {
    return (
      <PrimitiveToastDescription
        ref={ref}
        className={cx('kavo-toast-description', className)}
        {...props}
      />
    );
  },
);

ToastDescription.displayName = 'Toast.Description';

export type ToastCloseProps = PrimitiveToastCloseProps;

export const ToastClose = React.forwardRef<HTMLButtonElement, ToastCloseProps>(function ToastClose(
  { className, ...props },
  ref,
) {
  return <PrimitiveToastClose ref={ref} className={cx('kavo-toast-close', className)} {...props} />;
});

ToastClose.displayName = 'Toast.Close';

export type ToastActionProps = PrimitiveToastActionProps;

export const ToastAction = React.forwardRef<HTMLButtonElement, ToastActionProps>(
  function ToastAction({ className, ...props }, ref) {
    return (
      <PrimitiveToastAction ref={ref} className={cx('kavo-toast-action', className)} {...props} />
    );
  },
);

ToastAction.displayName = 'Toast.Action';

export const Toast = {
  Provider: ToastProvider,
  Viewport: ToastViewport,
  Root: ToastRoot,
  Title: ToastTitle,
  Description: ToastDescription,
  Close: ToastClose,
  Action: ToastAction,
};
