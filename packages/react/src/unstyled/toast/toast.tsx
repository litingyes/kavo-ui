import type { DataAttributes } from '@kavo-ui/core';
import { composeEventHandlers } from '@kavo-ui/core';
import {
  getToastActionProps,
  getToastCloseProps,
  getToastDescriptionProps,
  getToastProps,
  getToastTitleProps,
  getToastViewportProps,
} from '@kavo-ui/primitives';
import * as React from 'react';
import { ToastRootContext, useToastContext } from './context';
import { ToastProvider } from './manager';

export { ToastProvider, useToast, type ToastProviderProps } from './manager';

export interface ToastViewportProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const ToastViewport = React.forwardRef<HTMLDivElement, ToastViewportProps>(
  function ToastViewport(props, ref) {
    const { toasts, dismiss } = useToastContext('Toast.Viewport');
    return (
      <div ref={ref} {...getToastViewportProps()} {...props}>
        {toasts.map((toast) => (
          <ToastRoot
            key={toast.id}
            duration={toast.duration}
            updateKey={toast.updateKey}
            onOpenChange={(open) => {
              if (!open) dismiss(toast.id);
            }}
          >
            <ToastTitle>{toast.title}</ToastTitle>
            {toast.description ? <ToastDescription>{toast.description}</ToastDescription> : null}
            <ToastClose>Dismiss</ToastClose>
          </ToastRoot>
        ))}
      </div>
    );
  },
);

ToastViewport.displayName = 'Toast.Viewport';

export interface ToastRootProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  duration?: number;
  /** Increments when the toast is upserted or updated; restarts the timer. */
  updateKey?: number;
  /** Pause the auto-dismiss timer while the pointer is over the toast. */
  pauseOnHover?: boolean;
  /** Pause the auto-dismiss timer while focus is inside the toast. */
  pauseOnFocus?: boolean;
}

export const ToastRoot = React.forwardRef<HTMLDivElement, ToastRootProps>(function ToastRoot(
  {
    open: controlledOpen,
    defaultOpen = true,
    onOpenChange,
    duration = 5000,
    updateKey = 0,
    pauseOnHover = true,
    pauseOnFocus = true,
    onPointerEnter,
    onPointerLeave,
    onFocus,
    onBlur,
    ...props
  },
  ref,
) {
  const [open, setOpenState] = React.useState(controlledOpen ?? defaultOpen);
  const [paused, setPaused] = React.useState(false);

  const onOpenChangeRef = React.useRef(onOpenChange);
  React.useEffect(() => {
    onOpenChangeRef.current = onOpenChange;
  }, [onOpenChange]);
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (controlledOpen === undefined) setOpenState(next);
      onOpenChangeRef.current?.(next);
    },
    [controlledOpen],
  );

  const remainingRef = React.useRef(duration);
  const startedAtRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    remainingRef.current = duration;
  }, [duration, updateKey]);

  React.useEffect(() => {
    if (!open || paused || duration <= 0) return;
    startedAtRef.current = Date.now();
    const timer = window.setTimeout(() => setOpen(false), Math.max(0, remainingRef.current));
    return () => {
      window.clearTimeout(timer);
      if (startedAtRef.current === null) return;
      remainingRef.current = Math.max(
        0,
        remainingRef.current - (Date.now() - startedAtRef.current),
      );
      startedAtRef.current = null;
    };
  }, [open, paused, duration, updateKey, setOpen]);

  const context = React.useMemo(() => ({ setOpen }), [setOpen]);
  if (!open) return null;
  return (
    <ToastRootContext.Provider value={context}>
      <div
        ref={ref}
        {...getToastProps({ open, paused })}
        onPointerEnter={composeEventHandlers(onPointerEnter, () => {
          if (pauseOnHover) setPaused(true);
        })}
        onPointerLeave={composeEventHandlers(onPointerLeave, () => {
          if (pauseOnHover) setPaused(false);
        })}
        onFocus={composeEventHandlers(onFocus, () => {
          if (pauseOnFocus) setPaused(true);
        })}
        onBlur={composeEventHandlers(onBlur, (event) => {
          if (!pauseOnFocus) return;
          const next = event.relatedTarget;
          if (next instanceof Node && event.currentTarget.contains(next)) return;
          setPaused(false);
        })}
        {...props}
      />
    </ToastRootContext.Provider>
  );
});

ToastRoot.displayName = 'Toast.Root';

export interface ToastTitleProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const ToastTitle = React.forwardRef<HTMLDivElement, ToastTitleProps>(
  function ToastTitle(props, ref) {
    return <div ref={ref} {...getToastTitleProps()} {...props} />;
  },
);

ToastTitle.displayName = 'Toast.Title';

export interface ToastDescriptionProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const ToastDescription = React.forwardRef<HTMLDivElement, ToastDescriptionProps>(
  function ToastDescription(props, ref) {
    return <div ref={ref} {...getToastDescriptionProps()} {...props} />;
  },
);

ToastDescription.displayName = 'Toast.Description';

export interface ToastCloseProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>, DataAttributes {}

export const ToastClose = React.forwardRef<HTMLButtonElement, ToastCloseProps>(function ToastClose(
  { onClick, ...props },
  ref,
) {
  const { setOpen } = React.useContext(ToastRootContext) ?? {
    setOpen: () => {},
  };
  return (
    <button
      ref={ref}
      {...getToastCloseProps()}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) setOpen(false);
      }}
      {...props}
    />
  );
});

ToastClose.displayName = 'Toast.Close';

export interface ToastActionProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>, DataAttributes {}

export const ToastAction = React.forwardRef<HTMLButtonElement, ToastActionProps>(
  function ToastAction(props, ref) {
    return <button ref={ref} {...getToastActionProps()} {...props} />;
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
