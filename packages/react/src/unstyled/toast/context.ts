import * as React from 'react';

export interface ToastOptions {
  /** Upserts by id: adding an existing id updates it in place and restarts the timer. */
  id?: string;
  title: string;
  description?: string;
  /** Milliseconds before auto-dismiss. `0` keeps the toast until it is closed. */
  duration?: number;
}

export interface ToastRecord extends Omit<ToastOptions, 'id'> {
  id: string;
  /** Increments on every add/upsert/update so the timer and visuals can restart. */
  updateKey: number;
}

export type ToastUpdate = Partial<Omit<ToastOptions, 'id'>>;

/** A promise state accepts a title string or full toast options. */
export type ToastPromiseContent = string | ToastOptions;

export type ToastPromiseResult<Value> =
  | ToastPromiseContent
  | ((value: Value) => ToastPromiseContent);

export interface ToastPromiseOptions<Value> {
  loading: ToastPromiseContent;
  success: ToastPromiseResult<Value>;
  error: ToastPromiseResult<unknown>;
  /** Duration for the settled success/error toast. Defaults to 5000ms. */
  duration?: number;
}

export interface ToastContextValue {
  toasts: ToastRecord[];
  toast: (options: ToastOptions) => string;
  update: (id: string, updates: ToastUpdate | ((current: ToastRecord) => ToastUpdate)) => void;
  promise: <Value>(promise: Promise<Value>, options: ToastPromiseOptions<Value>) => Promise<Value>;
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
