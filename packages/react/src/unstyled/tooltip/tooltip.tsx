import type { DataAttributes, FloatingPlacement } from '@kavo-ui/core';
import {
  getTooltipArrowProps,
  getTooltipIds,
  getTooltipPopupProps,
  getTooltipPositionerProps,
  getTooltipTriggerProps,
} from '@kavo-ui/primitives';
import * as React from 'react';
import {
  Portal,
  useComposedRefs,
  useControllableState,
  useHover,
  usePosition,
  useStableId,
} from '../../runtime';
import { TooltipContext, useTooltipContext, type TooltipContextValue } from './context';

export interface TooltipRootProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  delay?: number;
  closeDelay?: number;
  children?: React.ReactNode;
}

export function TooltipRoot({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  delay = 200,
  closeDelay = 300,
  children,
}: TooltipRootProps): React.ReactElement {
  const [open, setOpen] = useControllableState({
    value: controlledOpen,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
    name: 'Tooltip',
  });
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const baseId = useStableId();
  const ids = React.useMemo(() => getTooltipIds(baseId), [baseId]);

  const context = React.useMemo<TooltipContextValue>(
    () => ({ state: { open }, ids, setOpen, triggerRef, openDelay: delay, closeDelay }),
    [open, ids, setOpen, delay, closeDelay],
  );

  return <TooltipContext.Provider value={context}>{children}</TooltipContext.Provider>;
}

export interface TooltipTriggerProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>, DataAttributes {}

export const TooltipTrigger = React.forwardRef<HTMLButtonElement, TooltipTriggerProps>(
  function TooltipTrigger(
    { onPointerEnter, onPointerLeave, onFocus, onBlur, onKeyDown, ...props },
    ref,
  ) {
    const { state, ids, setOpen, triggerRef, openDelay, closeDelay } =
      useTooltipContext('Tooltip.Trigger');
    const mergedRef = useComposedRefs(ref, triggerRef);
    const hover = useHover({
      open: state.open,
      onOpenChange: setOpen,
      openDelay,
      closeDelay,
    });

    return (
      <button
        ref={mergedRef}
        {...getTooltipTriggerProps(state, ids)}
        onPointerEnter={(event) => {
          onPointerEnter?.(event);
          hover.onPointerEnter(event);
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event);
          hover.onPointerLeave(event);
        }}
        onFocus={(event) => {
          onFocus?.(event);
          hover.onFocus(event);
        }}
        onBlur={(event) => {
          onBlur?.(event);
          hover.onBlur(event);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          hover.onKeyDown(event);
        }}
        {...props}
      />
    );
  },
);

TooltipTrigger.displayName = 'Tooltip.Trigger';

export interface TooltipPortalProps {
  children?: React.ReactNode;
  container?: HTMLElement | null;
}

export function TooltipPortal({
  children,
  container,
}: TooltipPortalProps): React.ReactElement | null {
  const { state } = useTooltipContext('Tooltip.Portal');
  if (!state.open) return null;
  return <Portal container={container}>{children}</Portal>;
}

export interface TooltipPositionerProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  placement?: FloatingPlacement;
  sideOffset?: number;
  alignOffset?: number;
  collisionPadding?: number;
  flip?: boolean;
  shift?: boolean;
}

export const TooltipPositioner = React.forwardRef<HTMLDivElement, TooltipPositionerProps>(
  function TooltipPositioner(
    {
      placement = 'top',
      sideOffset = 6,
      alignOffset = 0,
      collisionPadding = 8,
      flip = true,
      shift = true,
      style,
      ...props
    },
    ref,
  ) {
    const { state, triggerRef } = useTooltipContext('Tooltip.Positioner');
    const positionerRef = React.useRef<HTMLDivElement>(null);
    const mergedRef = useComposedRefs(ref, positionerRef);
    const position = usePosition({
      open: state.open,
      anchorRef: triggerRef,
      positionerRef,
      placement,
      sideOffset,
      alignOffset,
      collisionPadding,
      flip,
      shift,
    });

    return (
      <div
        ref={mergedRef}
        {...getTooltipPositionerProps({
          side: position.side,
          align: position.align,
          positioned: position.positioned,
        })}
        style={{
          ...style,
          position: 'fixed',
          insetInlineStart: 0,
          insetBlockStart: 0,
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
          visibility: position.positioned ? 'visible' : 'hidden',
        }}
        {...props}
      />
    );
  },
);

TooltipPositioner.displayName = 'Tooltip.Positioner';

export interface TooltipPopupProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const TooltipPopup = React.forwardRef<HTMLDivElement, TooltipPopupProps>(
  function TooltipPopup(props, ref) {
    const { state, ids } = useTooltipContext('Tooltip.Popup');
    return <div ref={ref} {...getTooltipPopupProps(state, ids)} {...props} />;
  },
);

TooltipPopup.displayName = 'Tooltip.Popup';

export interface TooltipArrowProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const TooltipArrow = React.forwardRef<HTMLDivElement, TooltipArrowProps>(
  function TooltipArrow(props, ref) {
    return <div ref={ref} {...getTooltipArrowProps()} {...props} />;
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
