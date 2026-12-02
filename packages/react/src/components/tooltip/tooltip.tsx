import {
  TooltipArrow as PrimitiveTooltipArrow,
  TooltipPopup as PrimitiveTooltipPopup,
  TooltipPortal as PrimitiveTooltipPortal,
  TooltipPositioner as PrimitiveTooltipPositioner,
  TooltipRoot as PrimitiveTooltipRoot,
  TooltipTrigger as PrimitiveTooltipTrigger,
  type TooltipArrowProps as PrimitiveTooltipArrowProps,
  type TooltipPopupProps as PrimitiveTooltipPopupProps,
  type TooltipPortalProps as PrimitiveTooltipPortalProps,
  type TooltipPositionerProps as PrimitiveTooltipPositionerProps,
  type TooltipRootProps as PrimitiveTooltipRootProps,
  type TooltipTriggerProps as PrimitiveTooltipTriggerProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type TooltipRootProps = PrimitiveTooltipRootProps;
export const TooltipRoot = PrimitiveTooltipRoot;

export type TooltipTriggerProps = PrimitiveTooltipTriggerProps;

export const TooltipTrigger = React.forwardRef<HTMLButtonElement, TooltipTriggerProps>(
  function TooltipTrigger({ className, ...props }, ref) {
    return (
      <PrimitiveTooltipTrigger
        ref={ref}
        className={cx('kavo-tooltip-trigger', className)}
        {...props}
      />
    );
  },
);

TooltipTrigger.displayName = 'Tooltip.Trigger';

export type TooltipPortalProps = PrimitiveTooltipPortalProps;
export const TooltipPortal = PrimitiveTooltipPortal;

export type TooltipPositionerProps = PrimitiveTooltipPositionerProps;

export const TooltipPositioner = React.forwardRef<HTMLDivElement, TooltipPositionerProps>(
  function TooltipPositioner({ className, ...props }, ref) {
    return (
      <PrimitiveTooltipPositioner
        ref={ref}
        className={cx('kavo-tooltip-positioner', className)}
        {...props}
      />
    );
  },
);

TooltipPositioner.displayName = 'Tooltip.Positioner';

export type TooltipPopupProps = PrimitiveTooltipPopupProps;

export const TooltipPopup = React.forwardRef<HTMLDivElement, TooltipPopupProps>(
  function TooltipPopup({ className, ...props }, ref) {
    return (
      <PrimitiveTooltipPopup ref={ref} className={cx('kavo-tooltip-popup', className)} {...props} />
    );
  },
);

TooltipPopup.displayName = 'Tooltip.Popup';

export type TooltipArrowProps = PrimitiveTooltipArrowProps;

export const TooltipArrow = React.forwardRef<HTMLDivElement, TooltipArrowProps>(
  function TooltipArrow({ className, ...props }, ref) {
    return (
      <PrimitiveTooltipArrow ref={ref} className={cx('kavo-tooltip-arrow', className)} {...props} />
    );
  },
);

TooltipArrow.displayName = 'Tooltip.Arrow';

export const Tooltip = {
  Root: TooltipRoot,
  Trigger: TooltipTrigger,
  Portal: TooltipPortal,
  Positioner: TooltipPositioner,
  Popup: TooltipPopup,
  Arrow: TooltipArrow,
};
