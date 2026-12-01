import type { DataAttributes } from '@kavo-ui/core';
import { composeEventHandlers, createRovingFocus } from '@kavo-ui/core';
import {
  getTabsContentProps,
  getTabsListKeyDownHandler,
  getTabsListProps,
  getTabsRootProps,
  getTabsTriggerHandlers,
  getTabsTriggerProps,
  isTabsValueSelected,
  type TabsState,
} from '@kavo-ui/primitives';
import * as React from 'react';
import {
  useComposedRefs,
  useControllableState,
  useIsomorphicLayoutEffect,
  useStableId,
} from '../../runtime';
import {
  TabsContext,
  useTabsContext,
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
  const [currentValue, setValue] = useControllableState({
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
    const hasCurrent = triggers.some((trigger) => trigger.dataset.value === currentValue);
    if (currentValue && hasCurrent) return;

    const firstEnabled = triggers.find(
      (trigger) =>
        !trigger.hasAttribute('disabled') && trigger.getAttribute('aria-disabled') !== 'true',
    );
    const firstValue = firstEnabled?.dataset.value;
    if (firstValue && firstValue !== currentValue) setValue(firstValue);
  }, [currentValue, isControlled, setValue]);

  const state: TabsState = { value: currentValue, baseId, orientation, dir };

  const context = React.useMemo<TabsContextValue>(
    () => ({ state: { value: currentValue, baseId, orientation, dir }, setValue, activationMode }),
    [currentValue, baseId, orientation, dir, setValue, activationMode],
  );

  return (
    <TabsContext.Provider value={context}>
      <div ref={mergedRef} {...getTabsRootProps(state)} {...props} />
    </TabsContext.Provider>
  );
});

TabsRoot.displayName = 'Tabs.Root';

export interface TabsListProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  loop?: boolean;
}

export const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(function TabsList(
  { loop = true, onKeyDown, ...props },
  ref,
) {
  const { state, setValue, activationMode } = useTabsContext('Tabs.List');
  const listRef = React.useRef<HTMLDivElement>(null);
  const mergedRef = useComposedRefs(ref, listRef);

  const roving = React.useMemo(
    () =>
      createRovingFocus({
        orientation: state.orientation,
        dir: state.dir,
        loop,
        selector: '[role="tab"]',
        onMove: (nextValue) => {
          if (activationMode === 'automatic') setValue(nextValue);
        },
      }),
    [state.orientation, state.dir, loop, activationMode, setValue],
  );

  const handleKeyDown = React.useMemo(
    () =>
      getTabsListKeyDownHandler({
        activationMode,
        setValue,
        roving,
        getContainer: () => listRef.current,
      }),
    [activationMode, setValue, roving],
  );

  return (
    // `role="tablist"` and `aria-orientation` come from the contract spread below.
    // oxlint-disable-next-line jsx-a11y/no-static-element-interactions -- role is applied by getTabsListProps.
    <div
      ref={mergedRef}
      {...getTabsListProps(state)}
      onKeyDown={composeEventHandlers(onKeyDown, handleKeyDown)}
      {...props}
    />
  );
});

TabsList.displayName = 'Tabs.List';

export interface TabsTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, DataAttributes {
  value: string;
}

export const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  function TabsTrigger({ value, disabled = false, onClick, onFocus, ...props }, ref) {
    const { state, setValue, activationMode } = useTabsContext('Tabs.Trigger');
    const selected = isTabsValueSelected(state, value);

    const handlers = React.useMemo(
      () => getTabsTriggerHandlers({ value, disabled, selected, activationMode, setValue }),
      [value, disabled, selected, activationMode, setValue],
    );

    return (
      <button
        ref={ref}
        {...getTabsTriggerProps(state, value, { disabled })}
        onClick={composeEventHandlers(onClick, handlers.onClick)}
        onFocus={composeEventHandlers(onFocus, handlers.onFocus)}
        {...props}
      />
    );
  },
);

TabsTrigger.displayName = 'Tabs.Trigger';

export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  value: string;
  forceMount?: boolean;
}

export const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(function TabsContent(
  { value, forceMount = false, ...props },
  ref,
) {
  const { state } = useTabsContext('Tabs.Content');
  const selected = isTabsValueSelected(state, value);

  if (!selected && !forceMount) return null;

  return <div ref={ref} {...getTabsContentProps(state, value)} {...props} />;
});

TabsContent.displayName = 'Tabs.Content';

export const Tabs = {
  Root: TabsRoot,
  List: TabsList,
  Trigger: TabsTrigger,
  Content: TabsContent,
};
