import type { DataAttributes } from '@kavo/core';
import { composeEventHandlers, useComposedRefs, useRovingFocus } from '@kavo/core';
import * as React from 'react';
import { useTabsContext } from './context';

export interface TabsListProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  loop?: boolean;
}

export const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(function TabsList(
  { loop = true, onKeyDown, ...props },
  ref,
) {
  const { orientation, activationMode, dir, setValue } = useTabsContext('Tabs.List');
  const listRef = React.useRef<HTMLDivElement>(null);
  const mergedRef = useComposedRefs(ref, listRef);

  const { onKeyDown: rovingKeyDown } = useRovingFocus({
    containerRef: listRef,
    orientation,
    dir,
    loop,
    selector: '[role="tab"]',
    onMove: (nextValue) => {
      if (activationMode === 'automatic') setValue(nextValue);
    },
  });

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (
        activationMode === 'manual' &&
        (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar')
      ) {
        const target =
          event.target instanceof HTMLElement
            ? event.target.closest<HTMLElement>('[role="tab"]')
            : null;
        const nextValue = target?.getAttribute('data-value');
        if (nextValue && !target?.hasAttribute('disabled')) {
          event.preventDefault();
          setValue(nextValue);
          return;
        }
      }

      rovingKeyDown(event);
    },
    [activationMode, rovingKeyDown, setValue],
  );

  return (
    // Focus lives on the tabs via roving tabIndex; the tablist itself is not a tab stop.
    // eslint-disable-next-line jsx-a11y/interactive-supports-focus
    <div
      ref={mergedRef}
      role="tablist"
      aria-orientation={orientation}
      data-kavo-tabs-list=""
      data-orientation={orientation}
      onKeyDown={composeEventHandlers(onKeyDown, handleKeyDown)}
      {...props}
    />
  );
});

TabsList.displayName = 'Tabs.List';
