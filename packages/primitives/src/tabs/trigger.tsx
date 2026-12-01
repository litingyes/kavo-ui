import type { DataAttributes } from '@kavo-ui/core';
import { composeEventHandlers } from '@kavo-ui/core';
import * as React from 'react';
import { useTabsContext } from './context';

export interface TabsTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, DataAttributes {
  value: string;
}

export const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  function TabsTrigger({ value, disabled = false, onClick, onFocus, ...props }, ref) {
    const {
      value: selectedValue,
      setValue,
      orientation,
      activationMode,
      getTriggerId,
      getContentId,
    } = useTabsContext('Tabs.Trigger');
    const selected = selectedValue === value;

    const handleClick = React.useCallback(() => {
      if (disabled) return;
      setValue(value);
    }, [disabled, setValue, value]);

    const handleFocus = React.useCallback(() => {
      if (disabled) return;
      if (activationMode === 'automatic' && !selected) setValue(value);
    }, [activationMode, disabled, selected, setValue, value]);

    return (
      <button
        ref={ref}
        type="button"
        role="tab"
        id={getTriggerId(value)}
        aria-selected={selected}
        aria-controls={getContentId(value)}
        tabIndex={selected ? 0 : -1}
        disabled={disabled}
        data-kavo-collection-item=""
        data-value={value}
        data-state={selected ? 'active' : 'inactive'}
        data-disabled={disabled ? '' : undefined}
        data-orientation={orientation}
        onClick={composeEventHandlers(onClick, handleClick)}
        onFocus={composeEventHandlers(onFocus, handleFocus)}
        {...props}
      />
    );
  },
);

TabsTrigger.displayName = 'Tabs.Trigger';
