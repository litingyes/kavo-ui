import type { DataAttributes } from '@kavo-ui/core';
import * as React from 'react';
import { useTabsContext } from './context';

export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  value: string;
  forceMount?: boolean;
}

export const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(function TabsContent(
  { value, forceMount = false, ...props },
  ref,
) {
  const {
    value: selectedValue,
    orientation,
    getTriggerId,
    getContentId,
  } = useTabsContext('Tabs.Content');
  const selected = selectedValue === value;

  if (!selected && !forceMount) return null;

  return (
    <div
      ref={ref}
      role="tabpanel"
      id={getContentId(value)}
      aria-labelledby={getTriggerId(value)}
      tabIndex={0}
      hidden={!selected}
      data-kavo-tabs-content=""
      data-state={selected ? 'active' : 'inactive'}
      data-orientation={orientation}
      {...props}
    />
  );
});

TabsContent.displayName = 'Tabs.Content';
