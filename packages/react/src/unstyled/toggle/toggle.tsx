/* oxlint-disable jsx-a11y/no-static-element-interactions -- role is applied by getToggleGroupRootProps. */
import type { DataAttributes } from '@kavo-ui/core';
import { composeEventHandlers, someTrue } from '@kavo-ui/core';
import {
  getToggleGroupRootProps,
  getToggleRootProps,
  normalizeToggleGroupValue,
  serializeToggleGroupValue,
  toggleGroupValue,
  type ToggleGroupOrientation,
} from '@kavo-ui/primitives';
import * as React from 'react';
import {
  useComposedRefs,
  useControllableState,
  useIsomorphicLayoutEffect,
  useRovingFocus,
  useStableId,
} from '../../runtime';
import { useDirection } from '../direction-provider';
import { ToggleGroupContext, useToggleGroupContext, type ToggleGroupContextValue } from './context';

export interface ToggleGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'>, DataAttributes {
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  multiple?: boolean;
  orientation?: ToggleGroupOrientation;
  loopFocus?: boolean;
  disabled?: boolean;
}

export const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(function ToggleGroup(
  {
    value,
    defaultValue,
    onValueChange,
    multiple = false,
    orientation = 'horizontal',
    loopFocus = true,
    disabled = false,
    onKeyDown,
    ...props
  },
  ref,
) {
  const dir = useDirection();
  const groupRef = React.useRef<HTMLDivElement>(null);
  const mergedRef = useComposedRefs(ref, groupRef);
  const [values, setValues] = useControllableState({
    value: value === undefined ? undefined : normalizeToggleGroupValue(value, multiple),
    defaultValue: normalizeToggleGroupValue(defaultValue, multiple),
    onChange: (next) => onValueChange?.(serializeToggleGroupValue(next, multiple)),
    name: 'ToggleGroup',
  });
  const [activeValue, setActiveValue] = React.useState<string | null>(null);

  useIsomorphicLayoutEffect(() => {
    const container = groupRef.current;
    if (!container) return;
    const toggles = Array.from(container.querySelectorAll<HTMLElement>('[data-kavo-toggle]'));
    const available = toggles
      .map((toggle) => toggle.dataset.value)
      .filter((item): item is string => Boolean(item));
    if (available.length === 0) return;
    const selected = available.find((item) => values.includes(item));
    setActiveValue(selected ?? available[0] ?? null);
  }, [values]);

  const roving = useRovingFocus({
    containerRef: groupRef,
    orientation,
    dir,
    loop: loopFocus,
    selector: '[data-kavo-toggle]',
    onMove: (nextValue) => setActiveValue(nextValue),
  });

  const context = React.useMemo<ToggleGroupContextValue>(
    () => ({
      values,
      multiple,
      disabled,
      orientation,
      activeValue,
      setActiveValue,
      toggle: (currentValue, pressed) => {
        setValues((previous) => toggleGroupValue(previous, currentValue, pressed, multiple));
      },
    }),
    [values, multiple, disabled, orientation, activeValue, setValues],
  );

  return (
    <ToggleGroupContext.Provider value={context}>
      <div
        ref={mergedRef}
        {...getToggleGroupRootProps({ multiple, orientation, disabled })}
        onKeyDown={composeEventHandlers(onKeyDown, roving.onKeyDown)}
        {...props}
      />
    </ToggleGroupContext.Provider>
  );
});

ToggleGroup.displayName = 'ToggleGroup';

export interface ToggleProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'>, DataAttributes {
  value?: string;
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  disabled?: boolean;
}

export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(function Toggle(
  {
    value,
    pressed: controlledPressed,
    defaultPressed = false,
    onPressedChange,
    disabled = false,
    onClick,
    onFocus,
    children,
    ...props
  },
  ref,
) {
  const group = useToggleGroupContext();
  const generatedId = useStableId();
  const resolvedValue = value ?? generatedId;
  const [standalonePressed, setStandalonePressed] = useControllableState({
    value: controlledPressed,
    defaultValue: defaultPressed,
    onChange: onPressedChange,
    name: 'Toggle',
  });

  const checked = group ? group.values.includes(resolvedValue) : standalonePressed;
  const resolvedDisabled = someTrue(disabled, group?.disabled);

  const handleClick = (): void => {
    if (resolvedDisabled) return;
    const next = !checked;
    if (group) {
      group.toggle(resolvedValue, next);
      onPressedChange?.(next);
    } else {
      setStandalonePressed(next);
    }
  };

  const handleFocus = (): void => {
    group?.setActiveValue(resolvedValue);
  };

  const tabIndex = group ? (group.activeValue === resolvedValue ? 0 : -1) : undefined;

  return (
    <button
      ref={ref}
      {...getToggleRootProps({ pressed: checked, disabled: resolvedDisabled }, resolvedValue)}
      disabled={resolvedDisabled}
      tabIndex={tabIndex}
      onClick={composeEventHandlers(onClick, handleClick)}
      onFocus={composeEventHandlers(onFocus, handleFocus)}
      {...props}
    >
      {children}
    </button>
  );
});

Toggle.displayName = 'Toggle';
