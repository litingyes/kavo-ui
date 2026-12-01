import * as React from 'react';
import { useIsomorphicLayoutEffect } from '../dom/use-isomorphic-layout-effect';

export interface UseControllableStateOptions<T> {
  value?: T;
  defaultValue: T;
  onChange?: (value: T) => void;
  name?: string;
}

type SetStateAction<T> = T | ((previous: T) => T);

function isDev(): boolean {
  return typeof process !== 'undefined' && process.env.NODE_ENV !== 'production';
}

/**
 * Controlled/uncontrolled state with a stable setter and the latest callback.
 * In controlled mode the internal state is never written; the caller owns it.
 */
export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
  name = 'state',
}: UseControllableStateOptions<T>): [T, (next: SetStateAction<T>) => void] {
  const [internalValue, setInternalValue] = React.useState<T>(defaultValue);
  const isControlled = value !== undefined;
  const state = isControlled ? value : internalValue;

  const stateRef = React.useRef(state);
  useIsomorphicLayoutEffect(() => {
    stateRef.current = state;
  }, [state]);

  const onChangeRef = React.useRef(onChange);
  React.useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const controlledRef = React.useRef(isControlled);
  React.useEffect(() => {
    if (isDev() && controlledRef.current !== isControlled) {
      console.warn(
        `[kavo] ${name} switched between controlled and uncontrolled. Choose one mode for the lifetime of the component.`,
      );
    }
    controlledRef.current = isControlled;
  }, [isControlled, name]);

  const setState = React.useCallback(
    (next: SetStateAction<T>) => {
      const previous = stateRef.current;
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- typeof cannot narrow a generic T to the updater branch.
      const resolved = typeof next === 'function' ? (next as (previous: T) => T)(previous) : next;
      if (Object.is(resolved, previous)) return;

      if (!isControlled) {
        stateRef.current = resolved;
        setInternalValue(resolved);
      }
      onChangeRef.current?.(resolved);
    },
    [isControlled],
  );

  return [state, setState];
}
