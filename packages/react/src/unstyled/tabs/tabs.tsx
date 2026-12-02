import type { DataAttributes } from '@kavo-ui/core';
import { composeEventHandlers, createRovingFocus } from '@kavo-ui/core';
import {
  getTabsContentProps,
  getTabsIndicatorProps,
  getTabsListKeyDownHandler,
  getTabsListProps,
  getTabsRootProps,
  getTabsTriggerHandlers,
  getTabsTriggerProps,
  isTabsValueSelected,
  type TabsActivationDirection,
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
  const [activationDirection, setActivationDirection] =
    React.useState<TabsActivationDirection>('none');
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

  const selectValue = React.useCallback(
    (next: string) => {
      if (next === currentValue) return;
      const root = rootRef.current;
      if (root) {
        const triggers = Array.from(root.querySelectorAll<HTMLElement>('[role="tab"]'));
        const previousIndex = triggers.findIndex(
          (trigger) => trigger.dataset.value === currentValue,
        );
        const nextIndex = triggers.findIndex((trigger) => trigger.dataset.value === next);
        if (previousIndex >= 0 && nextIndex >= 0) {
          setActivationDirection(nextIndex >= previousIndex ? 'forward' : 'backward');
        }
      }
      setValue(next);
    },
    [currentValue, setValue],
  );

  const state = React.useMemo<TabsState>(
    () => ({ value: currentValue, baseId, orientation, dir, activationDirection }),
    [currentValue, baseId, orientation, dir, activationDirection],
  );

  const context = React.useMemo<TabsContextValue>(
    () => ({ state, setValue: selectValue, activationMode }),
    [state, selectValue, activationMode],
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
  keepMounted?: boolean;
}

export const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(function TabsContent(
  { value, forceMount = false, keepMounted = false, ...props },
  ref,
) {
  const { state } = useTabsContext('Tabs.Content');
  const selected = isTabsValueSelected(state, value);

  if (!selected && !forceMount && !keepMounted) return null;

  return <div ref={ref} {...getTabsContentProps(state, value)} {...props} />;
});

TabsContent.displayName = 'Tabs.Content';

export interface TabsIndicatorProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const TabsIndicator = React.forwardRef<HTMLDivElement, TabsIndicatorProps>(
  function TabsIndicator({ style, ...props }, ref) {
    const { state } = useTabsContext('Tabs.Indicator');
    const indicatorRef = React.useRef<HTMLDivElement>(null);
    const mergedRef = useComposedRefs(ref, indicatorRef);

    const update = React.useCallback(() => {
      const indicator = indicatorRef.current;
      const list = indicator?.parentElement;
      if (!indicator || !list) return;
      const triggers = Array.from(list.querySelectorAll<HTMLElement>('[role="tab"]'));
      const trigger = triggers.find((candidate) => candidate.dataset.value === state.value);
      if (!trigger) return;
      const listRect = list.getBoundingClientRect();
      const rect = trigger.getBoundingClientRect();
      indicator.style.setProperty(
        '--kavo-tabs-indicator-left',
        `${rect.left - listRect.left + list.scrollLeft}px`,
      );
      indicator.style.setProperty(
        '--kavo-tabs-indicator-top',
        `${rect.top - listRect.top + list.scrollTop}px`,
      );
      indicator.style.setProperty('--kavo-tabs-indicator-width', `${rect.width}px`);
      indicator.style.setProperty('--kavo-tabs-indicator-height', `${rect.height}px`);
    }, [state.value]);

    useIsomorphicLayoutEffect(() => {
      update();
      const list = indicatorRef.current?.parentElement;
      if (!list) return;
      const observer =
        typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => update());
      observer?.observe(list);
      window.addEventListener('resize', update);
      return () => {
        observer?.disconnect();
        window.removeEventListener('resize', update);
      };
    }, [update]);

    return <div ref={mergedRef} {...getTabsIndicatorProps(state)} style={style} {...props} />;
  },
);

TabsIndicator.displayName = 'Tabs.Indicator';

export const Tabs = {
  Root: TabsRoot,
  List: TabsList,
  Trigger: TabsTrigger,
  Content: TabsContent,
  Indicator: TabsIndicator,
};
