import type { DataAttributes } from '@kavo-ui/core';
import {
  getToastActionProps,
  getToastCloseProps,
  getToastDescriptionProps,
  getToastProps,
  getToastTitleProps,
  getToastViewportProps,
} from '@kavo-ui/primitives';
import * as React from 'react';
import {
  ToastContext,
  ToastRootContext,
  useToastContext,
  type ToastOptions,
  type ToastRecord,
} from './context';

let toastId = 0;

export interface ToastProviderProps {
  children?: React.ReactNode;
}

export function ToastProvider({ children }: ToastProviderProps): React.ReactElement {
  const [toasts, setToasts] = React.useState<ToastRecord[]>([]);

  const dismiss = React.useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const toast = React.useCallback((options: ToastOptions) => {
    const id = `toast-${++toastId}`;
    setToasts((current) => [...current, { ...options, id }]);
    return id;
  }, []);

  const context = React.useMemo(() => ({ toasts, toast, dismiss }), [toasts, toast, dismiss]);
  return <ToastContext.Provider value={context}>{children}</ToastContext.Provider>;
}

export function useToast(): ReturnType<typeof useToastContext> {
  return useToastContext('useToast');
}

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
}

export const ToastRoot = React.forwardRef<HTMLDivElement, ToastRootProps>(function ToastRoot(
  { open: controlledOpen, defaultOpen = true, onOpenChange, duration = 5000, ...props },
  ref,
) {
  const [open, setOpenState] = React.useState(controlledOpen ?? defaultOpen);
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (controlledOpen === undefined) setOpenState(next);
      onOpenChange?.(next);
    },
    [controlledOpen, onOpenChange],
  );

  React.useEffect(() => {
    if (!open || duration <= 0) return;
    const timer = window.setTimeout(() => setOpen(false), duration);
    return () => window.clearTimeout(timer);
  }, [open, duration, setOpen]);

  const context = React.useMemo(() => ({ setOpen }), [setOpen]);
  if (!open) return null;
  return (
    <ToastRootContext.Provider value={context}>
      <div ref={ref} {...getToastProps({ open })} {...props} />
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
