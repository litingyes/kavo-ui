import {
  PopoverArrow as PrimitivePopoverArrow,
  PopoverClose as PrimitivePopoverClose,
  PopoverDescription as PrimitivePopoverDescription,
  PopoverPopup as PrimitivePopoverPopup,
  PopoverPortal as PrimitivePopoverPortal,
  PopoverPositioner as PrimitivePopoverPositioner,
  PopoverRoot as PrimitivePopoverRoot,
  PopoverTitle as PrimitivePopoverTitle,
  PopoverTrigger as PrimitivePopoverTrigger,
  type PopoverArrowProps as PrimitivePopoverArrowProps,
  type PopoverCloseProps as PrimitivePopoverCloseProps,
  type PopoverDescriptionProps as PrimitivePopoverDescriptionProps,
  type PopoverPopupProps as PrimitivePopoverPopupProps,
  type PopoverPortalProps as PrimitivePopoverPortalProps,
  type PopoverPositionerProps as PrimitivePopoverPositionerProps,
  type PopoverRootProps as PrimitivePopoverRootProps,
  type PopoverTitleProps as PrimitivePopoverTitleProps,
  type PopoverTriggerProps as PrimitivePopoverTriggerProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type PopoverRootProps = PrimitivePopoverRootProps;
export const PopoverRoot = PrimitivePopoverRoot;

export type PopoverTriggerProps = PrimitivePopoverTriggerProps;

export const PopoverTrigger = React.forwardRef<HTMLButtonElement, PopoverTriggerProps>(
  function PopoverTrigger({ className, ...props }, ref) {
    return (
      <PrimitivePopoverTrigger
        ref={ref}
        className={cx('kavo-popover-trigger', className)}
        {...props}
      />
    );
  },
);

PopoverTrigger.displayName = 'Popover.Trigger';

export type PopoverPortalProps = PrimitivePopoverPortalProps;
export const PopoverPortal = PrimitivePopoverPortal;

export type PopoverPositionerProps = PrimitivePopoverPositionerProps;

export const PopoverPositioner = React.forwardRef<HTMLDivElement, PopoverPositionerProps>(
  function PopoverPositioner({ className, ...props }, ref) {
    return (
      <PrimitivePopoverPositioner
        ref={ref}
        className={cx('kavo-popover-positioner', className)}
        {...props}
      />
    );
  },
);

PopoverPositioner.displayName = 'Popover.Positioner';

export type PopoverPopupProps = PrimitivePopoverPopupProps;

export const PopoverPopup = React.forwardRef<HTMLDivElement, PopoverPopupProps>(
  function PopoverPopup({ className, ...props }, ref) {
    return (
      <PrimitivePopoverPopup ref={ref} className={cx('kavo-popover-popup', className)} {...props} />
    );
  },
);

PopoverPopup.displayName = 'Popover.Popup';

export type PopoverArrowProps = PrimitivePopoverArrowProps;

export const PopoverArrow = React.forwardRef<HTMLDivElement, PopoverArrowProps>(
  function PopoverArrow({ className, ...props }, ref) {
    return (
      <PrimitivePopoverArrow ref={ref} className={cx('kavo-popover-arrow', className)} {...props} />
    );
  },
);

PopoverArrow.displayName = 'Popover.Arrow';

export type PopoverTitleProps = PrimitivePopoverTitleProps;

export const PopoverTitle = React.forwardRef<HTMLHeadingElement, PopoverTitleProps>(
  function PopoverTitle({ className, ...props }, ref) {
    return (
      <PrimitivePopoverTitle ref={ref} className={cx('kavo-popover-title', className)} {...props} />
    );
  },
);

PopoverTitle.displayName = 'Popover.Title';

export type PopoverDescriptionProps = PrimitivePopoverDescriptionProps;

export const PopoverDescription = React.forwardRef<HTMLParagraphElement, PopoverDescriptionProps>(
  function PopoverDescription({ className, ...props }, ref) {
    return (
      <PrimitivePopoverDescription
        ref={ref}
        className={cx('kavo-popover-description', className)}
        {...props}
      />
    );
  },
);

PopoverDescription.displayName = 'Popover.Description';

export type PopoverCloseProps = PrimitivePopoverCloseProps;

export const PopoverClose = React.forwardRef<HTMLButtonElement, PopoverCloseProps>(
  function PopoverClose({ className, ...props }, ref) {
    return (
      <PrimitivePopoverClose ref={ref} className={cx('kavo-popover-close', className)} {...props} />
    );
  },
);

PopoverClose.displayName = 'Popover.Close';

export const Popover = {
  Root: PopoverRoot,
  Trigger: PopoverTrigger,
  Portal: PopoverPortal,
  Positioner: PopoverPositioner,
  Popup: PopoverPopup,
  Arrow: PopoverArrow,
  Title: PopoverTitle,
  Description: PopoverDescription,
  Close: PopoverClose,
};
