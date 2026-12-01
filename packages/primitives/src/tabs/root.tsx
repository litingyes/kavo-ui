import type { DataAttributes } from '@kavo/core';
import {
  useComposedRefs,
  useControllableState,
  useIsomorphicLayoutEffect,
  useStableId,
} from '@kavo/core';
import * as React from 'react';
import {
  sanitizeTabsId,
  TabsContext,
  type TabsActivationMode,
  type TabsContextValue,
  type TabsDirection,
  type TabsOrientation,
} from './context';

export interface TabsRootProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'>, DataAttributes {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: TabsOrientation;
  activationMode?: TabsActivationMode;
  dir?: TabsDirection;
}

export const TabsRoot = React.forwardRef<HTMLDivElement, TabsRootProps>(function TabsRoot(
  {
    value,
    defaultValue = '',
    onValueChange,
    orientation = 'horizontal',
    activationMode = 'automatic',
    dir = 'ltr',
    ...props
  },
  ref,
) {
  const [currentValue, setCurrentValue] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
    name: 'Tabs',
  });
  const baseId = useStableId();
  const rootRef = React.useRef<HTMLDivElement>(null);
  const mergedRef = useComposedRefs(ref, rootRef);
  const isControlled = value !== undefined;

  useIsomorphicLayoutEffect(() => {
    if (isControlled) return;
    const root = rootRef.current;
    if (!root) return;

    const triggers = Array.from(root.querySelectorAll<HTMLElement>('[role="tab"]'));
    const hasCurrent = triggers.some(
      (trigger) => trigger.getAttribute('data-value') === currentValue,
    );
    if (currentValue && hasCurrent) return;

    const firstEnabled = triggers.find(
      (trigger) =>
        !trigger.hasAttribute('disabled') && trigger.getAttribute('aria-disabled') !== 'true',
    );
    const firstValue = firstEnabled?.getAttribute('data-value');
    if (firstValue && firstValue !== currentValue) setCurrentValue(firstValue);
  }, [currentValue, isControlled, setCurrentValue]);

  const context = React.useMemo<TabsContextValue>(
    () => ({
      value: currentValue,
      setValue: setCurrentValue,
      orientation,
      activationMode,
      dir,
      baseId,
      getTriggerId: (triggerValue: string) => `${baseId}-trigger-${sanitizeTabsId(triggerValue)}`,
      getContentId: (contentValue: string) => `${baseId}-content-${sanitizeTabsId(contentValue)}`,
    }),
    [currentValue, setCurrentValue, orientation, activationMode, dir, baseId],
  );

  return (
    <TabsContext.Provider value={context}>
      <div
        ref={mergedRef}
        dir={dir}
        data-kavo-tabs=""
        data-orientation={orientation}
        data-dir={dir}
        {...props}
      />
    </TabsContext.Provider>
  );
});

TabsRoot.displayName = 'Tabs.Root';
