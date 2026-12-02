/* oxlint-disable jsx-a11y/no-static-element-interactions, jsx-a11y/heading-has-content -- role and heading content come from the contract and children. */
import type { DataAttributes, FloatingPlacement } from '@kavo-ui/core';
import {
  getPreviewCardArrowProps,
  getPreviewCardDescriptionProps,
  getPreviewCardIds,
  getPreviewCardPopupProps,
  getPreviewCardPositionerProps,
  getPreviewCardTitleProps,
  getPreviewCardTriggerProps,
} from '@kavo-ui/primitives';
import * as React from 'react';
import {
  Portal,
  useComposedRefs,
  useControllableState,
  useIsomorphicLayoutEffect,
  usePosition,
  useStableId,
} from '../../runtime';
import { PreviewCardContext, usePreviewCardContext, type PreviewCardContextValue } from './context';

export interface PreviewCardRootProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  delay?: number;
  closeDelay?: number;
  children?: React.ReactNode;
}

export function PreviewCardRoot({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  delay = 300,
  closeDelay = 300,
  children,
}: PreviewCardRootProps): React.ReactElement {
  const [open, setOpen] = useControllableState({
    value: controlledOpen,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
    name: 'PreviewCard',
  });
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const popupRef = React.useRef<HTMLDivElement>(null);
  const openTimer = React.useRef<number | null>(null);
  const closeTimer = React.useRef<number | null>(null);
  const baseId = useStableId();
  const ids = React.useMemo(() => getPreviewCardIds(baseId), [baseId]);
  const [hasTitle, setHasTitle] = React.useState(false);
  const [hasDescription, setHasDescription] = React.useState(false);

  const clearOpen = React.useCallback(() => {
    if (openTimer.current !== null) window.clearTimeout(openTimer.current);
    openTimer.current = null;
  }, []);
  const clearClose = React.useCallback(() => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }, []);

  const openNow = React.useCallback(() => {
    clearOpen();
    clearClose();
    setOpen(true);
  }, [clearOpen, clearClose, setOpen]);

  const openDelayed = React.useCallback(() => {
    clearOpen();
    clearClose();
    openTimer.current = window.setTimeout(() => setOpen(true), delay);
  }, [clearOpen, clearClose, setOpen, delay]);

  const closeDelayed = React.useCallback(() => {
    clearOpen();
    clearClose();
    closeTimer.current = window.setTimeout(() => setOpen(false), closeDelay);
  }, [clearOpen, clearClose, setOpen, closeDelay]);

  const cancelClose = React.useCallback(() => clearClose(), [clearClose]);

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      clearOpen();
      clearClose();
      setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, clearOpen, clearClose, setOpen]);

  React.useEffect(
    () => () => {
      clearOpen();
      clearClose();
    },
    [clearOpen, clearClose],
  );

  const context = React.useMemo<PreviewCardContextValue>(
    () => ({
      state: { open },
      ids,
      triggerRef,
      popupRef,
      hasTitle,
      hasDescription,
      setHasTitle,
      setHasDescription,
      openNow,
      openDelayed,
      closeDelayed,
      cancelClose,
    }),
    [open, ids, hasTitle, hasDescription, openNow, openDelayed, closeDelayed, cancelClose],
  );

  return <PreviewCardContext.Provider value={context}>{children}</PreviewCardContext.Provider>;
}

export interface PreviewCardTriggerProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>, DataAttributes {}

export const PreviewCardTrigger = React.forwardRef<HTMLButtonElement, PreviewCardTriggerProps>(
  function PreviewCardTrigger({ onPointerEnter, onPointerLeave, onFocus, onBlur, ...props }, ref) {
    const { state, ids, triggerRef, openNow, openDelayed, closeDelayed } =
      usePreviewCardContext('PreviewCard.Trigger');
    const mergedRef = useComposedRefs(ref, triggerRef);

    return (
      <button
        ref={mergedRef}
        {...getPreviewCardTriggerProps(state, ids)}
        onPointerEnter={(event) => {
          onPointerEnter?.(event);
          if (event.pointerType !== 'touch') openDelayed();
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event);
          if (event.pointerType !== 'touch') closeDelayed();
        }}
        onFocus={(event) => {
          onFocus?.(event);
          openNow();
        }}
        onBlur={(event) => {
          onBlur?.(event);
          closeDelayed();
        }}
        {...props}
      />
    );
  },
);

PreviewCardTrigger.displayName = 'PreviewCard.Trigger';

export interface PreviewCardPortalProps {
  children?: React.ReactNode;
  container?: HTMLElement | null;
}

export function PreviewCardPortal({
  children,
  container,
}: PreviewCardPortalProps): React.ReactElement | null {
  const { state } = usePreviewCardContext('PreviewCard.Portal');
  if (!state.open) return null;
  return <Portal container={container}>{children}</Portal>;
}

export interface PreviewCardPositionerProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  placement?: FloatingPlacement;
  sideOffset?: number;
  alignOffset?: number;
  collisionPadding?: number;
  flip?: boolean;
  shift?: boolean;
}

export const PreviewCardPositioner = React.forwardRef<HTMLDivElement, PreviewCardPositionerProps>(
  function PreviewCardPositioner(
    {
      placement = 'bottom-start',
      sideOffset = 8,
      alignOffset = 0,
      collisionPadding = 8,
      flip = true,
      shift = true,
      style,
      ...props
    },
    ref,
  ) {
    const { state, triggerRef } = usePreviewCardContext('PreviewCard.Positioner');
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
        {...getPreviewCardPositionerProps({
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

PreviewCardPositioner.displayName = 'PreviewCard.Positioner';

export interface PreviewCardPopupProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const PreviewCardPopup = React.forwardRef<HTMLDivElement, PreviewCardPopupProps>(
  function PreviewCardPopup(
    { onPointerEnter, onPointerLeave, onKeyDown, 'aria-label': ariaLabel, ...props },
    ref,
  ) {
    const { state, ids, popupRef, hasTitle, hasDescription, closeDelayed, cancelClose } =
      usePreviewCardContext('PreviewCard.Popup');
    const mergedRef = useComposedRefs(ref, popupRef);

    if (!state.open) return null;

    return (
      <div
        ref={mergedRef}
        {...getPreviewCardPopupProps(state, ids, { hasTitle, hasDescription, ariaLabel })}
        onPointerEnter={(event) => {
          onPointerEnter?.(event);
          cancelClose();
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event);
          closeDelayed();
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.key === 'Escape') closeDelayed();
        }}
        {...props}
      />
    );
  },
);

PreviewCardPopup.displayName = 'PreviewCard.Popup';

export interface PreviewCardArrowProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const PreviewCardArrow = React.forwardRef<HTMLDivElement, PreviewCardArrowProps>(
  function PreviewCardArrow(props, ref) {
    return <div ref={ref} {...getPreviewCardArrowProps()} {...props} />;
  },
);

PreviewCardArrow.displayName = 'PreviewCard.Arrow';

export interface PreviewCardTitleProps
  extends React.HTMLAttributes<HTMLHeadingElement>, DataAttributes {}

export const PreviewCardTitle = React.forwardRef<HTMLHeadingElement, PreviewCardTitleProps>(
  function PreviewCardTitle(props, ref) {
    const { ids, setHasTitle } = usePreviewCardContext('PreviewCard.Title');
    useIsomorphicLayoutEffect(() => {
      setHasTitle(true);
      return () => setHasTitle(false);
    }, [setHasTitle]);
    return <h3 ref={ref} {...getPreviewCardTitleProps(ids)} {...props} />;
  },
);

PreviewCardTitle.displayName = 'PreviewCard.Title';

export interface PreviewCardDescriptionProps
  extends React.HTMLAttributes<HTMLParagraphElement>, DataAttributes {}

export const PreviewCardDescription = React.forwardRef<
  HTMLParagraphElement,
  PreviewCardDescriptionProps
>(function PreviewCardDescription(props, ref) {
  const { ids, setHasDescription } = usePreviewCardContext('PreviewCard.Description');
  useIsomorphicLayoutEffect(() => {
    setHasDescription(true);
    return () => setHasDescription(false);
  }, [setHasDescription]);
  return <p ref={ref} {...getPreviewCardDescriptionProps(ids)} {...props} />;
});

PreviewCardDescription.displayName = 'PreviewCard.Description';

export const PreviewCard = {
  Root: PreviewCardRoot,
  Trigger: PreviewCardTrigger,
  Portal: PreviewCardPortal,
  Positioner: PreviewCardPositioner,
  Popup: PreviewCardPopup,
  Arrow: PreviewCardArrow,
  Title: PreviewCardTitle,
  Description: PreviewCardDescription,
};
