/* oxlint-disable jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events, eslint/max-lines, react/refs -- listbox roles and option activation are supplied by the contract. */
import { createTypeahead, type DataAttributes, type FloatingPlacement } from '@kavo-ui/core';
import { composeEventHandlers } from '@kavo-ui/core';
import {
  getSelectGroupLabelProps,
  getSelectGroupProps,
  getSelectIconProps,
  getSelectIds,
  getSelectItemIndicatorProps,
  getSelectItemProps,
  getSelectListKeyDownHandler,
  getSelectPopupProps,
  getSelectPositionerProps,
  getSelectSeparatorProps,
  getSelectTriggerProps,
  getSelectValueProps,
  type SelectState,
} from '@kavo-ui/primitives';
import * as React from 'react';
import {
  Portal,
  useComposedRefs,
  useControllableState,
  useFocusScope,
  useIsomorphicLayoutEffect,
  usePopup,
  usePosition,
  useStableId,
} from '../../runtime';
import { SelectContext, useSelectContext, type SelectContextValue } from './context';

export interface SelectRootProps {
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  items?: ReadonlyArray<{ value: string; label: string }>;
  children?: React.ReactNode;
}

export function SelectRoot({
  value: controlledValue,
  defaultValue = null,
  onValueChange,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  items,
  children,
}: SelectRootProps): React.ReactElement {
  const [value, setValue] = useControllableState<string | null>({
    value: controlledValue,
    defaultValue,
    onChange: onValueChange,
    name: 'Select',
  });
  const [open, setOpen] = useControllableState({
    value: controlledOpen,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
    name: 'Select',
  });
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const popupRef = React.useRef<HTMLDivElement>(null);
  const baseId = useStableId();
  const ids = React.useMemo(() => getSelectIds(baseId), [baseId]);
  const labelsRef = React.useRef(new Map<string, string>());
  const [labelVersion, setLabelVersion] = React.useState(0);

  React.useEffect(() => {
    if (!items) return;
    for (const item of items) labelsRef.current.set(item.value, item.label);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- items prop changes seed the label map.
    setLabelVersion((current) => current + 1);
  }, [items]);

  const registerLabel = React.useCallback((itemValue: string, label: string) => {
    if (labelsRef.current.get(itemValue) === label) return;
    labelsRef.current.set(itemValue, label);
    setLabelVersion((current) => current + 1);
  }, []);
  const getLabel = React.useCallback(
    (itemValue: string | null) =>
      itemValue === null ? undefined : labelsRef.current.get(itemValue),
    [],
  );

  const state = React.useMemo<SelectState>(
    () => ({ open, value, disabled }),
    [open, value, disabled],
  );
  const context = React.useMemo<SelectContextValue>(
    () => ({
      state,
      ids,
      setOpen,
      setValue,
      triggerRef,
      popupRef,
      registerLabel,
      getLabel,
      labelVersion,
    }),
    [state, ids, setOpen, setValue, registerLabel, getLabel, labelVersion],
  );

  return <SelectContext.Provider value={context}>{children}</SelectContext.Provider>;
}

export interface SelectTriggerProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>, DataAttributes {}

export const SelectTrigger = React.forwardRef<HTMLButtonElement, SelectTriggerProps>(
  function SelectTrigger({ onClick, ...props }, ref) {
    const { state, setOpen, ids, triggerRef } = useSelectContext('Select.Trigger');
    const mergedRef = useComposedRefs(ref, triggerRef);
    return (
      <button
        ref={mergedRef}
        {...getSelectTriggerProps(state, ids)}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented) return;
          setOpen(!state.open);
        }}
        {...props}
      />
    );
  },
);

SelectTrigger.displayName = 'Select.Trigger';

export interface SelectValueProps extends React.HTMLAttributes<HTMLSpanElement>, DataAttributes {
  placeholder?: string;
}

export const SelectValue = React.forwardRef<HTMLSpanElement, SelectValueProps>(function SelectValue(
  { placeholder = '', children, ...props },
  ref,
) {
  const { state, getLabel } = useSelectContext('Select.Value');
  return (
    <span ref={ref} {...getSelectValueProps()} {...props}>
      {children ?? getLabel(state.value) ?? placeholder}
    </span>
  );
});

SelectValue.displayName = 'Select.Value';

export interface SelectIconProps extends React.HTMLAttributes<HTMLSpanElement>, DataAttributes {}

export const SelectIcon = React.forwardRef<HTMLSpanElement, SelectIconProps>(
  function SelectIcon(props, ref) {
    return <span ref={ref} {...getSelectIconProps()} {...props} />;
  },
);

SelectIcon.displayName = 'Select.Icon';

export interface SelectPortalProps {
  children?: React.ReactNode;
  container?: HTMLElement | null;
}

export function SelectPortal({
  children,
  container,
}: SelectPortalProps): React.ReactElement | null {
  const { state } = useSelectContext('Select.Portal');
  if (!state.open) return null;
  return <Portal container={container}>{children}</Portal>;
}

export interface SelectPositionerProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  placement?: FloatingPlacement;
  sideOffset?: number;
  alignOffset?: number;
  collisionPadding?: number;
}

export const SelectPositioner = React.forwardRef<HTMLDivElement, SelectPositionerProps>(
  function SelectPositioner(
    {
      placement = 'bottom-start',
      sideOffset = 6,
      alignOffset = 0,
      collisionPadding = 8,
      style,
      ...props
    },
    ref,
  ) {
    const { state, triggerRef } = useSelectContext('Select.Positioner');
    const positionerRef = React.useRef<HTMLDivElement>(null);
    const mergedRef = useComposedRefs(ref, positionerRef);
    const position = usePosition({
      open: state.open,
      anchorRef: triggerRef,
      positionerRef,
      placement,
      sideOffset,
      alignOffset,
      collisionPadding,
    });
    return (
      <div
        ref={mergedRef}
        {...getSelectPositionerProps({
          side: position.side,
          align: position.align,
          positioned: position.positioned,
        })}
        style={{
          ...style,
          position: 'fixed',
          insetInlineStart: 0,
          insetBlockStart: 0,
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
          opacity: position.positioned ? 1 : 0,
        }}
        {...props}
      />
    );
  },
);

SelectPositioner.displayName = 'Select.Positioner';

function getSelectTypeaheadItems(container: HTMLElement | null): {
  element: HTMLElement;
  text: string;
  disabled: boolean;
}[] {
  if (!container) return [];
  return Array.from(container.querySelectorAll<HTMLElement>('[role="option"]')).map((element) => ({
    element,
    text: element.textContent?.trim() ?? '',
    disabled: element.getAttribute('aria-disabled') === 'true',
  }));
}

export interface SelectPopupProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const SelectPopup = React.forwardRef<HTMLDivElement, SelectPopupProps>(function SelectPopup(
  { onKeyDown, ...props },
  ref,
) {
  const { state, ids, setOpen, setValue, triggerRef, popupRef } = useSelectContext('Select.Popup');
  const mergedRef = useComposedRefs(ref, popupRef);
  usePopup({
    open: state.open,
    onOpenChange: setOpen,
    anchorRef: triggerRef,
    contentRef: popupRef,
  });
  useFocusScope({
    active: state.open,
    nodeRef: popupRef,
    restoreFocusRef: triggerRef,
  });
  const typeahead = React.useMemo(() => createTypeahead(), []);
  React.useEffect(() => () => typeahead.clear(), [typeahead]);

  useIsomorphicLayoutEffect(() => {
    if (!state.open) return;
    const popup = popupRef.current;
    if (!popup) return;
    const selected =
      popup.querySelector<HTMLElement>('[role="option"][aria-selected="true"]') ??
      popup.querySelector<HTMLElement>('[role="option"]:not([aria-disabled="true"])');
    selected?.focus();
  }, [state.open]);

  const handleKeyDown = getSelectListKeyDownHandler({
    state,
    onClose: () => setOpen(false),
    onSelect: (next) => setValue(next),
  });

  if (!state.open) return null;
  return (
    <div
      ref={mergedRef}
      {...getSelectPopupProps(state, ids)}
      onKeyDown={composeEventHandlers(onKeyDown, (event) => {
        const match = typeahead.handleKey(event, getSelectTypeaheadItems(popupRef.current));
        if (match) {
          event.preventDefault();
          match.focus();
          return;
        }
        handleKeyDown({
          key: event.key,
          preventDefault: () => event.preventDefault(),
          target: event.target,
        });
      })}
      {...props}
    />
  );
});

SelectPopup.displayName = 'Select.Popup';

export interface SelectItemProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  value: string;
  disabled?: boolean;
}

export const SelectItem = React.forwardRef<HTMLDivElement, SelectItemProps>(function SelectItem(
  { value, disabled = false, onClick, children, ...props },
  ref,
) {
  const { state, setValue, setOpen, registerLabel } = useSelectContext('Select.Item');
  const itemRef = React.useRef<HTMLDivElement>(null);
  const mergedRef = useComposedRefs(ref, itemRef);

  useIsomorphicLayoutEffect(() => {
    registerLabel(value, itemRef.current?.textContent?.trim() ?? value);
  }, [value, registerLabel, children]);

  return (
    <div
      ref={mergedRef}
      {...getSelectItemProps(state, value, disabled)}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || disabled || state.disabled) return;
        setValue(value);
        setOpen(false);
      }}
      {...props}
    >
      {children}
    </div>
  );
});

SelectItem.displayName = 'Select.Item';

export interface SelectItemIndicatorProps
  extends React.HTMLAttributes<HTMLSpanElement>, DataAttributes {
  value: string;
}

export const SelectItemIndicator = React.forwardRef<HTMLSpanElement, SelectItemIndicatorProps>(
  function SelectItemIndicator({ value, ...props }, ref) {
    const { state } = useSelectContext('Select.ItemIndicator');
    return <span ref={ref} {...getSelectItemIndicatorProps(state, value)} {...props} />;
  },
);

SelectItemIndicator.displayName = 'Select.ItemIndicator';

export interface SelectGroupProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const SelectGroup = React.forwardRef<HTMLDivElement, SelectGroupProps>(
  function SelectGroup(props, ref) {
    return <div ref={ref} {...getSelectGroupProps()} {...props} />;
  },
);

SelectGroup.displayName = 'Select.Group';

export interface SelectGroupLabelProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const SelectGroupLabel = React.forwardRef<HTMLDivElement, SelectGroupLabelProps>(
  function SelectGroupLabel(props, ref) {
    const id = useStableId();
    return <div ref={ref} {...getSelectGroupLabelProps(id)} {...props} />;
  },
);

SelectGroupLabel.displayName = 'Select.GroupLabel';

export interface SelectSeparatorProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const SelectSeparator = React.forwardRef<HTMLDivElement, SelectSeparatorProps>(
  function SelectSeparator(props, ref) {
    return <div ref={ref} {...getSelectSeparatorProps()} {...props} />;
  },
);

SelectSeparator.displayName = 'Select.Separator';

export const Select = {
  Root: SelectRoot,
  Trigger: SelectTrigger,
  Value: SelectValue,
  Icon: SelectIcon,
  Portal: SelectPortal,
  Positioner: SelectPositioner,
  Popup: SelectPopup,
  Item: SelectItem,
  ItemIndicator: SelectItemIndicator,
  Group: SelectGroup,
  GroupLabel: SelectGroupLabel,
  Separator: SelectSeparator,
};
