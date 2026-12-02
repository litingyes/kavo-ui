import * as React from 'react';

export interface ToastOptions {
  title: string;
  description?: string;
  duration?: number;
}

export interface ToastRecord extends ToastOptions {
  id: string;
}

export interface ToastContextValue {
  toasts: ToastRecord[];
  toast: (options: ToastOptions) => string;
  dismiss: (id: string) => void;
}

export const ToastContext = React.createContext<ToastContextValue | null>(null);

export function useToastContext(part: string): ToastContextValue {
  const context = React.useContext(ToastContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <Toast.Provider>.`);
  return context;
}

export interface ToastRootContextValue {
  setOpen: (open: boolean) => void;
}

export const ToastRootContext = React.createContext<ToastRootContextValue | null>(null);
