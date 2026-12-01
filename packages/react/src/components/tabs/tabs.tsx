import {
  TabsContent as PrimitiveTabsContent,
  TabsList as PrimitiveTabsList,
  TabsRoot as PrimitiveTabsRoot,
  TabsTrigger as PrimitiveTabsTrigger,
  type TabsContentProps as PrimitiveTabsContentProps,
  type TabsListProps as PrimitiveTabsListProps,
  type TabsRootProps as PrimitiveTabsRootProps,
  type TabsTriggerProps as PrimitiveTabsTriggerProps,
} from '@kavo-ui/primitives';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type TabsVariant = 'underline' | 'pill';

export type TabsRootProps = PrimitiveTabsRootProps;

export const TabsRoot = React.forwardRef<HTMLDivElement, TabsRootProps>(function TabsRoot(
  { className, ...props },
  ref,
) {
  return <PrimitiveTabsRoot ref={ref} className={cx('kavo-tabs', className)} {...props} />;
});

TabsRoot.displayName = 'Tabs.Root';

export interface TabsListProps extends PrimitiveTabsListProps {
  variant?: TabsVariant;
}

export const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(function TabsList(
  { variant = 'underline', className, ...props },
  ref,
) {
  return (
    <PrimitiveTabsList
      ref={ref}
      className={cx('kavo-tabs-list', className)}
      data-variant={variant}
      {...props}
    />
  );
});

TabsList.displayName = 'Tabs.List';

export type TabsTriggerProps = PrimitiveTabsTriggerProps;

export const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  function TabsTrigger({ className, ...props }, ref) {
    return (
      <PrimitiveTabsTrigger ref={ref} className={cx('kavo-tabs-trigger', className)} {...props} />
    );
  },
);

TabsTrigger.displayName = 'Tabs.Trigger';

export type TabsContentProps = PrimitiveTabsContentProps;

export const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(function TabsContent(
  { className, ...props },
  ref,
) {
  return (
    <PrimitiveTabsContent ref={ref} className={cx('kavo-tabs-content', className)} {...props} />
  );
});

TabsContent.displayName = 'Tabs.Content';

export const Tabs = {
  Root: TabsRoot,
  List: TabsList,
  Trigger: TabsTrigger,
  Content: TabsContent,
};
