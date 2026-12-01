import * as React from 'react';

export type PossibleRef<T> = React.Ref<T> | undefined;

/** Merge callback and object refs into a single callback ref. */
export function mergeRefs<T>(...refs: PossibleRef<T>[]): React.RefCallback<T> {
  return (node: T | null) => {
    for (const ref of refs) {
      if (!ref) continue;
      if (typeof ref === 'function') {
        ref(node);
      } else {
        ref.current = node;
      }
    }
  };
}

export function useComposedRefs<T>(...refs: PossibleRef<T>[]): React.RefCallback<T> {
  return React.useMemo(() => mergeRefs(...refs), [refs]);
}
