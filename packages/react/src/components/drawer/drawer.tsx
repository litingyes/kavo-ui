import {
  Drawer as PrimitiveDrawer,
  DrawerBackdrop as PrimitiveDrawerBackdrop,
  DrawerContent as PrimitiveDrawerContent,
  DrawerDescription as PrimitiveDrawerDescription,
  DrawerHandle as PrimitiveDrawerHandle,
  DrawerRoot as PrimitiveDrawerRoot,
  DrawerTitle as PrimitiveDrawerTitle,
  DrawerTrigger as PrimitiveDrawerTrigger,
  DrawerViewport as PrimitiveDrawerViewport,
  type DrawerBackdropProps as PrimitiveDrawerBackdropProps,
  type DrawerContentProps as PrimitiveDrawerContentProps,
  type DrawerDescriptionProps as PrimitiveDrawerDescriptionProps,
  type DrawerHandleProps as PrimitiveDrawerHandleProps,
  type DrawerRootProps as PrimitiveDrawerRootProps,
  type DrawerTitleProps as PrimitiveDrawerTitleProps,
  type DrawerTriggerProps as PrimitiveDrawerTriggerProps,
  type DrawerViewportProps as PrimitiveDrawerViewportProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';
import { DialogClose, type DialogCloseProps } from '../dialog';

export type DrawerRootProps = PrimitiveDrawerRootProps;
export const DrawerRoot = PrimitiveDrawerRoot;

export type DrawerTriggerProps = PrimitiveDrawerTriggerProps;

export const DrawerTrigger = React.forwardRef<HTMLButtonElement, DrawerTriggerProps>(
  function DrawerTrigger({ className, ...props }, ref) {
    return (
      <PrimitiveDrawerTrigger
        ref={ref}
        className={cx('kavo-button', 'kavo-drawer-trigger', className)}
        data-variant="secondary"
        data-size="md"
        {...props}
      />
    );
  },
);

DrawerTrigger.displayName = 'Drawer.Trigger';

export type DrawerBackdropProps = PrimitiveDrawerBackdropProps;

export const DrawerBackdrop = React.forwardRef<HTMLDivElement, DrawerBackdropProps>(
  function DrawerBackdrop({ className, ...props }, ref) {
    return (
      <PrimitiveDrawerBackdrop
        ref={ref}
        className={cx('kavo-dialog-backdrop', className)}
        {...props}
      />
    );
  },
);

DrawerBackdrop.displayName = 'Drawer.Backdrop';

export type DrawerViewportProps = PrimitiveDrawerViewportProps;

export const DrawerViewport = React.forwardRef<HTMLDivElement, DrawerViewportProps>(
  function DrawerViewport({ className, ...props }, ref) {
    return (
      <PrimitiveDrawerViewport
        ref={ref}
        className={cx('kavo-drawer-viewport', className)}
        {...props}
      />
    );
  },
);

DrawerViewport.displayName = 'Drawer.Viewport';

export type DrawerContentProps = PrimitiveDrawerContentProps;

export const DrawerContent = React.forwardRef<HTMLDivElement, DrawerContentProps>(
  function DrawerContent({ className, ...props }, ref) {
    return (
      <PrimitiveDrawerContent
        ref={ref}
        className={cx('kavo-dialog-content', 'kavo-drawer-content', className)}
        {...props}
      />
    );
  },
);

DrawerContent.displayName = 'Drawer.Content';

export type DrawerTitleProps = PrimitiveDrawerTitleProps;

export const DrawerTitle = React.forwardRef<HTMLHeadingElement, DrawerTitleProps>(
  function DrawerTitle({ className, ...props }, ref) {
    return (
      <PrimitiveDrawerTitle ref={ref} className={cx('kavo-dialog-title', className)} {...props} />
    );
  },
);

DrawerTitle.displayName = 'Drawer.Title';

export type DrawerDescriptionProps = PrimitiveDrawerDescriptionProps;

export const DrawerDescription = React.forwardRef<HTMLParagraphElement, DrawerDescriptionProps>(
  function DrawerDescription({ className, ...props }, ref) {
    return (
      <PrimitiveDrawerDescription
        ref={ref}
        className={cx('kavo-dialog-description', className)}
        {...props}
      />
    );
  },
);

DrawerDescription.displayName = 'Drawer.Description';

export type DrawerHandleProps = PrimitiveDrawerHandleProps;

export const DrawerHandle = React.forwardRef<HTMLDivElement, DrawerHandleProps>(
  function DrawerHandle({ className, ...props }, ref) {
    return (
      <PrimitiveDrawerHandle ref={ref} className={cx('kavo-drawer-handle', className)} {...props} />
    );
  },
);

DrawerHandle.displayName = 'Drawer.Handle';

export type DrawerCloseProps = DialogCloseProps;

export const DrawerClose = React.forwardRef<HTMLButtonElement, DrawerCloseProps>(
  function DrawerClose({ className, variant = 'ghost', size = 'md', ...props }, ref) {
    return (
      <DialogClose
        ref={ref}
        className={cx('kavo-drawer-close', className)}
        variant={variant}
        size={size}
        {...props}
      />
    );
  },
);

DrawerClose.displayName = 'Drawer.Close';

export const Drawer = {
  Root: DrawerRoot,
  Trigger: DrawerTrigger,
  Portal: PrimitiveDrawer.Portal,
  Backdrop: DrawerBackdrop,
  Viewport: DrawerViewport,
  Content: DrawerContent,
  Title: DrawerTitle,
  Description: DrawerDescription,
  Close: DrawerClose,
  Handle: DrawerHandle,
};
