import * as React from 'react';
import {
  ToastContext,
  useToastContext,
  type ToastContextValue,
  type ToastOptions,
  type ToastPromiseContent,
  type ToastPromiseOptions,
  type ToastPromiseResult,
  type ToastRecord,
  type ToastUpdate,
} from './context';

let toastId = 0;

function contentToOptions(content: ToastPromiseContent): ToastOptions {
  return typeof content === 'string' ? { title: content } : content;
}

function resolvePromiseContent<Value>(
  content: ToastPromiseResult<Value>,
  value: Value,
): ToastOptions {
  const resolved = typeof content === 'function' ? content(value) : content;
  return contentToOptions(resolved);
}

export interface ToastProviderProps {
  children?: React.ReactNode;
}

export function ToastProvider({ children }: ToastProviderProps): React.ReactElement {
  const [toasts, setToasts] = React.useState<ToastRecord[]>([]);

  const dismiss = React.useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const toast = React.useCallback((options: ToastOptions) => {
    const id = options.id ?? `toast-${++toastId}`;
    setToasts((current) => {
      const index = current.findIndex((item) => item.id === id);
      if (index === -1) return [...current, { ...options, id, updateKey: 0 }];
      const existing = current[index];
      if (!existing) return current;
      const next = [...current];
      next[index] = { ...existing, ...options, id, updateKey: existing.updateKey + 1 };
      return next;
    });
    return id;
  }, []);

  const update = React.useCallback(
    (id: string, updates: ToastUpdate | ((current: ToastRecord) => ToastUpdate)) => {
      setToasts((current) => {
        const index = current.findIndex((item) => item.id === id);
        if (index === -1) return current;
        const existing = current[index];
        if (!existing) return current;
        const patch = typeof updates === 'function' ? updates(existing) : updates;
        const next = [...current];
        next[index] = { ...existing, ...patch, id, updateKey: existing.updateKey + 1 };
        return next;
      });
    },
    [],
  );

  const promise = React.useCallback(
    <Value,>(promiseValue: Promise<Value>, options: ToastPromiseOptions<Value>): Promise<Value> => {
      const loading = contentToOptions(options.loading);
      const id = toast({ title: loading.title, description: loading.description, duration: 0 });
      const settle = (content: ToastOptions) => {
        update(id, {
          title: content.title,
          description: content.description,
          duration: content.duration ?? options.duration ?? 5000,
        });
      };
      void promiseValue.then(
        (value) => settle(resolvePromiseContent(options.success, value)),
        (error: unknown) => settle(resolvePromiseContent(options.error, error)),
      );
      return promiseValue;
    },
    [toast, update],
  );

  const context = React.useMemo<ToastContextValue>(
    () => ({ toasts, toast, update, promise, dismiss }),
    [toasts, toast, update, promise, dismiss],
  );
  return <ToastContext.Provider value={context}>{children}</ToastContext.Provider>;
}

export function useToast(): ToastContextValue {
  return useToastContext('useToast');
}
