import type { DataAttributes } from '@kavo-ui/core';
import {
  getDrawerBackdropProps,
  getDrawerContentProps,
  getDrawerHandleProps,
  getDrawerViewportProps,
  type DrawerSide,
} from '@kavo-ui/primitives';
import {
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogPortal,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
  type DialogBackdropProps,
  type DialogCloseProps,
  type DialogContentProps,
  type DialogDescriptionProps,
  type DialogPortalProps,
  type DialogRootProps,
  type DialogTitleProps,
  type DialogTriggerProps,
} from '../dialog';
import { useDialogContext } from '../dialog/context';
import * as React from 'react';
import { DrawerSideContext } from './context';

export interface DrawerRootProps extends DialogRootProps {
  side?: DrawerSide;
}

export function DrawerRoot({
  side = 'right',
  children,
  ...props
}: DrawerRootProps): React.ReactElement {
  return (
    <DrawerSideContext.Provider value={side}>
      <DialogRoot {...props}>{children}</DialogRoot>
    </DrawerSideContext.Provider>
  );
}

export type DrawerTriggerProps = DialogTriggerProps;
export const DrawerTrigger = DialogTrigger;
export type DrawerPortalProps = DialogPortalProps;
export const DrawerPortal = DialogPortal;
export type DrawerTitleProps = DialogTitleProps;
export const DrawerTitle = DialogTitle;
export type DrawerDescriptionProps = DialogDescriptionProps;
export const DrawerDescription = DialogDescription;
export type DrawerCloseProps = DialogCloseProps;
export const DrawerClose = DialogClose;

export interface DrawerBackdropProps extends DialogBackdropProps, DataAttributes {}
export const DrawerBackdrop = React.forwardRef<HTMLDivElement, DrawerBackdropProps>(
  function DrawerBackdrop(props, ref) {
    return <DialogBackdrop ref={ref} {...getDrawerBackdropProps()} {...props} />;
  },
);

export interface DrawerViewportProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const DrawerViewport = React.forwardRef<HTMLDivElement, DrawerViewportProps>(
  function DrawerViewport(props, ref) {
    return <div ref={ref} {...getDrawerViewportProps()} {...props} />;
  },
);

export type DrawerContentProps = DialogContentProps;

export const DrawerContent = React.forwardRef<HTMLDivElement, DrawerContentProps>(
  function DrawerContent(props, ref) {
    const side = React.useContext(DrawerSideContext);
    const { state } = useDialogContext('Drawer.Content');
    return (
      <DialogContent
        ref={ref}
        {...getDrawerContentProps(state, side)}
        data-side={side}
        {...props}
      />
    );
  },
);

DrawerContent.displayName = 'Drawer.Content';

export interface DrawerHandleProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const DrawerHandle = React.forwardRef<HTMLDivElement, DrawerHandleProps>(
  function DrawerHandle(props, ref) {
    return <div ref={ref} {...getDrawerHandleProps()} {...props} />;
  },
);

DrawerHandle.displayName = 'Drawer.Handle';

export const Drawer = {
  Root: DrawerRoot,
  Trigger: DrawerTrigger,
  Portal: DrawerPortal,
  Backdrop: DrawerBackdrop,
  Viewport: DrawerViewport,
  Content: DrawerContent,
  Title: DrawerTitle,
  Description: DrawerDescription,
  Close: DrawerClose,
  Handle: DrawerHandle,
};
