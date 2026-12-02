/* oxlint-disable eslint/max-lines -- Dialog verbosity comes from the part surface and ARIA contract. */
import type { DataAttributes } from '@kavo-ui/core';
import { composeEventHandlers } from '@kavo-ui/core';
import {
  getDialogBackdropProps,
  getDialogCloseHandlers,
  getDialogCloseProps,
  getDialogContentProps,
  getDialogDescriptionProps,
  getDialogIds,
  getDialogTitleProps,
  getDialogTriggerHandlers,
  getDialogTriggerProps,
  getDialogViewportProps,
  isDialogPresent,
} from '@kavo-ui/primitives';
import * as React from 'react';
import {
  Portal,
  useComposedRefs,
  useControllableState,
  useFocusScope,
  useIsomorphicLayoutEffect,
  useLayer,
  usePresence,
  useStableId,
} from '../../runtime';
import { DialogContext, useDialogContext, type DialogContextValue } from './context';

export interface DialogRootProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  modal?: boolean;
  closeOnEscape?: boolean;
  closeOnOutsidePress?: boolean;
  triggerId?: string;
  actionsRef?: React.RefObject<DialogActions | null>;
  onOpenChangeComplete?: (open: boolean) => void;
  children?: React.ReactNode;
}

export interface DialogActions {
  open: () => void;
  close: () => void;
}

export function DialogRoot({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  modal = true,
  closeOnEscape = true,
  closeOnOutsidePress = true,
  triggerId,
  actionsRef,
  onOpenChangeComplete,
  children,
}: DialogRootProps): React.ReactElement {
  const [open, setOpen] = useControllableState({
    value: controlledOpen,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
    name: 'Dialog',
  });
  const [present, setPresent] = React.useState(open);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const baseId = useStableId();
  const ids = React.useMemo(() => getDialogIds(baseId), [baseId]);
  const [hasTitle, setHasTitle] = React.useState(false);
  const [hasDescription, setHasDescription] = React.useState(false);
  const previousOpenRef = React.useRef(open);

  React.useEffect(() => {
    // Keep the content mounted while the exit animation runs.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (open) setPresent(true);
  }, [open]);

  React.useEffect(() => {
    if (previousOpenRef.current === open) return;
    previousOpenRef.current = open;
    if (open) onOpenChangeComplete?.(true);
  }, [open, onOpenChangeComplete]);

  useIsomorphicLayoutEffect(() => {
    if (!actionsRef) return;
    actionsRef.current = {
      open: () => setOpen(true),
      close: () => setOpen(false),
    };
    return () => {
      actionsRef.current = null;
    };
  }, [actionsRef, setOpen]);

  const onExitComplete = React.useCallback(() => {
    setPresent(false);
    onOpenChangeComplete?.(false);
  }, [onOpenChangeComplete]);

  const context = React.useMemo<DialogContextValue>(
    () => ({
      state: { open, modal, hasTitle, hasDescription },
      present,
      setOpen,
      closeOnEscape,
      closeOnOutsidePress,
      triggerRef,
      ids,
      triggerId,
      onOpenChangeComplete,
      setHasTitle,
      setHasDescription,
      onExitComplete,
    }),
    [
      open,
      modal,
      hasTitle,
      hasDescription,
      present,
      setOpen,
      closeOnEscape,
      closeOnOutsidePress,
      ids,
      triggerId,
      onOpenChangeComplete,
      onExitComplete,
    ],
  );

  return <DialogContext.Provider value={context}>{children}</DialogContext.Provider>;
}

export interface DialogTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, DataAttributes {}

export const DialogTrigger = React.forwardRef<HTMLButtonElement, DialogTriggerProps>(
  function DialogTrigger({ type = 'button', onClick, ...props }, ref) {
    const { state, setOpen, triggerRef, ids, triggerId } = useDialogContext('Dialog.Trigger');
    const mergedRef = useComposedRefs(ref, triggerRef);
    const { onClick: handleClick } = getDialogTriggerHandlers({ open: state.open, setOpen });

    return (
      <button
        ref={mergedRef}
        {...getDialogTriggerProps(state, ids, type, triggerId)}
        onClick={composeEventHandlers(onClick, handleClick)}
        {...props}
      />
    );
  },
);

DialogTrigger.displayName = 'Dialog.Trigger';

export interface DialogPortalProps {
  children?: React.ReactNode;
  container?: HTMLElement | null;
  keepMounted?: boolean;
}

export function DialogPortal({
  children,
  container,
  keepMounted = false,
}: DialogPortalProps): React.ReactElement | null {
  const { state, present } = useDialogContext('Dialog.Portal');

  if (!keepMounted && !isDialogPresent({ open: state.open, present })) return null;

  return <Portal container={container}>{children}</Portal>;
}

export interface DialogViewportProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const DialogViewport = React.forwardRef<HTMLDivElement, DialogViewportProps>(
  function DialogViewport(props, ref) {
    return <div ref={ref} {...getDialogViewportProps()} {...props} />;
  },
);

DialogViewport.displayName = 'Dialog.Viewport';

export interface DialogBackdropProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const DialogBackdrop = React.forwardRef<HTMLDivElement, DialogBackdropProps>(
  function DialogBackdrop({ ...props }, ref) {
    const { state, present } = useDialogContext('Dialog.Backdrop');

    if (!isDialogPresent({ open: state.open, present })) return null;

    return <div ref={ref} {...getDialogBackdropProps(state)} {...props} />;
  },
);

DialogBackdrop.displayName = 'Dialog.Backdrop';

export interface DialogContentProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'role'>, DataAttributes {
  role?: 'dialog' | 'alertdialog';
  initialFocusRef?: React.RefObject<HTMLElement | null>;
  finalFocusRef?: React.RefObject<HTMLElement | null>;
  onEscapeKeyDown?: (event: KeyboardEvent) => void;
  onPointerDownOutside?: (event: PointerEvent) => void;
}

function isDev(): boolean {
  return typeof process !== 'undefined' && process.env.NODE_ENV !== 'production';
}

export const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
  function DialogContent(
    {
      role = 'dialog',
      initialFocusRef,
      finalFocusRef,
      onEscapeKeyDown,
      onPointerDownOutside,
      'aria-label': ariaLabel,
      ...props
    },
    ref,
  ) {
    const {
      state,
      present,
      setOpen,
      closeOnEscape,
      closeOnOutsidePress,
      triggerRef,
      ids,
      onExitComplete,
    } = useDialogContext('Dialog.Content');

    const contentRef = React.useRef<HTMLDivElement>(null);
    const mergedRef = useComposedRefs(ref, contentRef);

    useLayer({
      active: state.open,
      nodeRef: contentRef,
      triggerRef,
      modal: state.modal,
      closeOnEscape,
      closeOnOutsidePress,
      onDismiss: () => setOpen(false),
      onEscapeKeyDown,
      onPointerDownOutside,
    });

    useFocusScope({
      active: state.open,
      nodeRef: contentRef,
      initialFocusRef,
      restoreFocusRef: finalFocusRef ?? triggerRef,
    });

    usePresence({
      open: state.open,
      nodeRef: contentRef,
      onExitComplete,
    });

    React.useEffect(() => {
      if (!isDev() || !state.open || state.hasTitle || ariaLabel) return;

      const timer = window.setTimeout(() => {
        console.warn(
          '[kavo] Dialog.Content needs an accessible name. Render <Dialog.Title> or pass aria-label.',
        );
      }, 0);

      return () => window.clearTimeout(timer);
    }, [state.open, state.hasTitle, ariaLabel]);

    if (!isDialogPresent({ open: state.open, present })) return null;

    return (
      <div ref={mergedRef} {...getDialogContentProps(state, ids, { role, ariaLabel })} {...props} />
    );
  },
);

DialogContent.displayName = 'Dialog.Content';

export interface DialogTitleProps
  extends React.HTMLAttributes<HTMLHeadingElement>, DataAttributes {}

export const DialogTitle = React.forwardRef<HTMLHeadingElement, DialogTitleProps>(
  function DialogTitle({ id, children, ...props }, ref) {
    const { ids, setHasTitle } = useDialogContext('Dialog.Title');

    useIsomorphicLayoutEffect(() => {
      setHasTitle(true);
      return () => setHasTitle(false);
    }, [setHasTitle]);

    return (
      <h2 ref={ref} {...getDialogTitleProps(ids, id)} {...props}>
        {children}
      </h2>
    );
  },
);

DialogTitle.displayName = 'Dialog.Title';

export interface DialogDescriptionProps
  extends React.HTMLAttributes<HTMLParagraphElement>, DataAttributes {}

export const DialogDescription = React.forwardRef<HTMLParagraphElement, DialogDescriptionProps>(
  function DialogDescription({ id, ...props }, ref) {
    const { ids, setHasDescription } = useDialogContext('Dialog.Description');

    useIsomorphicLayoutEffect(() => {
      setHasDescription(true);
      return () => setHasDescription(false);
    }, [setHasDescription]);

    return <p ref={ref} {...getDialogDescriptionProps(ids, id)} {...props} />;
  },
);

DialogDescription.displayName = 'Dialog.Description';

export interface DialogCloseProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, DataAttributes {}

export const DialogClose = React.forwardRef<HTMLButtonElement, DialogCloseProps>(
  function DialogClose({ type = 'button', onClick, ...props }, ref) {
    const { setOpen } = useDialogContext('Dialog.Close');
    const { onClick: handleClick } = getDialogCloseHandlers({ setOpen });

    return (
      <button
        ref={ref}
        {...getDialogCloseProps(type)}
        onClick={composeEventHandlers(onClick, handleClick)}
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
  Viewport: DialogViewport,
  Backdrop: DialogBackdrop,
  Content: DialogContent,
  Title: DialogTitle,
  Description: DialogDescription,
  Close: DialogClose,
};
