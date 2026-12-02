/* oxlint-disable jsx-a11y/no-static-element-interactions -- popup keyboard handling complements the layer manager. */
/* oxlint-disable jsx-a11y/heading-has-content -- heading content comes from children. */
import { composeEventHandlers, type DataAttributes, type FloatingPlacement } from '@kavo-ui/core';
import {
  getPopoverArrowProps,
  getPopoverCloseProps,
  getPopoverDescriptionProps,
  getPopoverIds,
  getPopoverPopupProps,
  getPopoverPositionerProps,
  getPopoverTitleProps,
  getPopoverTriggerProps,
} from '@kavo-ui/primitives';
import * as React from 'react';
import {
  Portal,
  useComposedRefs,
  useControllableState,
  useFocusScope,
  useIsomorphicLayoutEffect,
  usePopup,
  usePosition,
  usePresence,
  useStableId,
} from '../../runtime';
import { PopoverContext, usePopoverContext, type PopoverContextValue } from './context';

export interface PopoverRootProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  closeOnEscape?: boolean;
  closeOnOutsidePress?: boolean;
  children?: React.ReactNode;
}

export function PopoverRoot({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  closeOnEscape = true,
  closeOnOutsidePress = true,
  children,
}: PopoverRootProps): React.ReactElement {
  const [open, setOpen] = useControllableState({
    value: controlledOpen,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
    name: 'Popover',
  });
  const [present, setPresent] = React.useState(open);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const popupRef = React.useRef<HTMLDivElement>(null);
  const baseId = useStableId();
  const ids = React.useMemo(() => getPopoverIds(baseId), [baseId]);
  const [hasTitle, setHasTitle] = React.useState(false);
  const [hasDescription, setHasDescription] = React.useState(false);

  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- presence must survive the exit animation.
    if (open) setPresent(true);
  }, [open]);

  const onExitComplete = React.useCallback(() => setPresent(false), []);

  const context = React.useMemo<PopoverContextValue>(
    () => ({
      state: { open },
      setOpen,
      present,
      closeOnEscape,
      closeOnOutsidePress,
      ids,
      triggerRef,
      popupRef,
      hasTitle,
      hasDescription,
      setHasTitle,
      setHasDescription,
      onExitComplete,
    }),
    [
      open,
      setOpen,
      present,
      ids,
      hasTitle,
      hasDescription,
      closeOnEscape,
      closeOnOutsidePress,
      onExitComplete,
    ],
  );

  return <PopoverContext.Provider value={context}>{children}</PopoverContext.Provider>;
}

export interface PopoverTriggerProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>, DataAttributes {}

export const PopoverTrigger = React.forwardRef<HTMLButtonElement, PopoverTriggerProps>(
  function PopoverTrigger({ onClick, ...props }, ref) {
    const { state, setOpen, ids, triggerRef } = usePopoverContext('Popover.Trigger');
    const mergedRef = useComposedRefs(ref, triggerRef);

    return (
      <button
        ref={mergedRef}
        {...getPopoverTriggerProps(state, ids)}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented) return;
          setOpen(!state.open);
        }}
        {...props}
      />
    );
  },
);

PopoverTrigger.displayName = 'Popover.Trigger';

export interface PopoverPortalProps {
  children?: React.ReactNode;
  container?: HTMLElement | null;
}

export function PopoverPortal({
  children,
  container,
}: PopoverPortalProps): React.ReactElement | null {
  const { state, present } = usePopoverContext('Popover.Portal');
  if (!state.open && !present) return null;
  return <Portal container={container}>{children}</Portal>;
}

export interface PopoverPositionerProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  placement?: FloatingPlacement;
  sideOffset?: number;
  alignOffset?: number;
  collisionPadding?: number;
  flip?: boolean;
  shift?: boolean;
}

export const PopoverPositioner = React.forwardRef<HTMLDivElement, PopoverPositionerProps>(
  function PopoverPositioner(
    {
      placement = 'bottom',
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
    const { state, triggerRef } = usePopoverContext('Popover.Positioner');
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
        {...getPopoverPositionerProps({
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
          opacity: position.positioned ? 1 : 0,
        }}
        {...props}
      />
    );
  },
);

PopoverPositioner.displayName = 'Popover.Positioner';

export interface PopoverPopupProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  initialFocusRef?: React.RefObject<HTMLElement | null>;
  finalFocusRef?: React.RefObject<HTMLElement | null>;
}

export const PopoverPopup = React.forwardRef<HTMLDivElement, PopoverPopupProps>(
  function PopoverPopup(
    { initialFocusRef, finalFocusRef, 'aria-label': ariaLabel, onKeyDown, ...props },
    ref,
  ) {
    const {
      state,
      setOpen,
      present,
      closeOnEscape,
      closeOnOutsidePress,
      ids,
      triggerRef,
      popupRef,
      hasTitle,
      hasDescription,
      onExitComplete,
    } = usePopoverContext('Popover.Popup');
    const mergedRef = useComposedRefs(ref, popupRef);

    usePopup({
      open: state.open,
      onOpenChange: setOpen,
      anchorRef: triggerRef,
      contentRef: popupRef,
      closeOnEscape,
      closeOnOutsidePress,
    });
    useFocusScope({
      active: state.open,
      nodeRef: popupRef,
      initialFocusRef,
      restoreFocusRef: finalFocusRef ?? triggerRef,
    });
    usePresence({ open: state.open, nodeRef: popupRef, onExitComplete });

    if (!state.open && !present) return null;

    return (
      <div
        ref={mergedRef}
        {...getPopoverPopupProps(state, ids, { hasTitle, hasDescription, ariaLabel })}
        onKeyDown={composeEventHandlers(onKeyDown, (event) => {
          if (event.key !== 'Escape' || !closeOnEscape) return;
          event.preventDefault();
          setOpen(false);
        })}
        {...props}
      />
    );
  },
);

PopoverPopup.displayName = 'Popover.Popup';

export interface PopoverArrowProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const PopoverArrow = React.forwardRef<HTMLDivElement, PopoverArrowProps>(
  function PopoverArrow(props, ref) {
    return <div ref={ref} {...getPopoverArrowProps()} {...props} />;
  },
);

PopoverArrow.displayName = 'Popover.Arrow';

export interface PopoverTitleProps
  extends React.HTMLAttributes<HTMLHeadingElement>, DataAttributes {}

export const PopoverTitle = React.forwardRef<HTMLHeadingElement, PopoverTitleProps>(
  function PopoverTitle(props, ref) {
    const { ids, setHasTitle } = usePopoverContext('Popover.Title');
    useIsomorphicLayoutEffect(() => {
      setHasTitle(true);
      return () => setHasTitle(false);
    }, [setHasTitle]);
    return <h2 ref={ref} {...getPopoverTitleProps(ids)} {...props} />;
  },
);

PopoverTitle.displayName = 'Popover.Title';

export interface PopoverDescriptionProps
  extends React.HTMLAttributes<HTMLParagraphElement>, DataAttributes {}

export const PopoverDescription = React.forwardRef<HTMLParagraphElement, PopoverDescriptionProps>(
  function PopoverDescription(props, ref) {
    const { ids, setHasDescription } = usePopoverContext('Popover.Description');
    useIsomorphicLayoutEffect(() => {
      setHasDescription(true);
      return () => setHasDescription(false);
    }, [setHasDescription]);
    return <p ref={ref} {...getPopoverDescriptionProps(ids)} {...props} />;
  },
);

PopoverDescription.displayName = 'Popover.Description';

export interface PopoverCloseProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, DataAttributes {}

export const PopoverClose = React.forwardRef<HTMLButtonElement, PopoverCloseProps>(
  function PopoverClose({ type = 'button', onClick, ...props }, ref) {
    const { setOpen } = usePopoverContext('Popover.Close');
    return (
      <button
        ref={ref}
        {...getPopoverCloseProps(type)}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented) return;
          setOpen(false);
        }}
        {...props}
      />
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
