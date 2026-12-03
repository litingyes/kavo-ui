/* oxlint-disable jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events, jsx-a11y/label-has-associated-control, react/refs, eslint/max-lines -- combobox/listbox roles, label linkage and event-time ref reads are intentional. */
import type { DataAttributes, FloatingPlacement } from '@kavo-ui/core';
import { composeEventHandlers } from '@kavo-ui/core';
import {
  getComboboxClearProps,
  getComboboxEmptyProps,
  getComboboxGroupLabelProps,
  getComboboxGroupProps,
  getComboboxIds,
  getComboboxInputProps,
  getComboboxItemProps,
  getComboboxLabelProps,
  getComboboxListProps,
  getComboboxPopupProps,
  getComboboxPositionerProps,
  getComboboxSeparatorProps,
  getComboboxTriggerProps,
  type ComboboxState,
} from '@kavo-ui/primitives';
import * as React from 'react';
import {
  Portal,
  useComposedRefs,
  useControllableState,
  usePopup,
  usePosition,
  useStableId,
} from '../../runtime';
import { useFieldContext } from '../field/context';
import { getFieldDescribedBy } from '@kavo-ui/primitives';
import { ComboboxContext, useComboboxContext, type ComboboxContextValue } from './context';

export interface ComboboxRootProps {
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  children?: React.ReactNode;
}

export function ComboboxRoot({
  value: controlledValue,
  defaultValue = null,
  onValueChange,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  children,
}: ComboboxRootProps): React.ReactElement {
  const [value, setValue] = useControllableState<string | null>({
    value: controlledValue,
    defaultValue,
    onChange: onValueChange,
    name: 'Combobox',
  });
  const [open, setOpen] = useControllableState({
    value: controlledOpen,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
    name: 'Combobox',
  });
  const [text, setText] = React.useState('');
  const [filter, setFilter] = React.useState('');
  const [activeId, setActiveId] = React.useState<string>();
  const [hasLabel, setHasLabel] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const popupRef = React.useRef<HTMLDivElement>(null);
  const baseId = useStableId();
  const ids = React.useMemo(() => getComboboxIds(baseId), [baseId]);
  const state = React.useMemo<ComboboxState>(
    () => ({ open, value, disabled }),
    [open, value, disabled],
  );

  const selectValue = React.useCallback(
    (next: string | null, label: string) => {
      setValue(next);
      setText(label);
      setFilter('');
      setOpen(false);
      inputRef.current?.focus();
    },
    [setValue, setOpen],
  );

  const context = React.useMemo<ComboboxContextValue>(
    () => ({
      state,
      ids,
      text,
      setText,
      filter,
      setFilter,
      activeId,
      setActiveId,
      setOpen,
      selectValue,
      inputRef,
      popupRef,
      hasLabel,
      setHasLabel,
    }),
    [state, ids, text, filter, activeId, setOpen, selectValue, hasLabel],
  );

  return <ComboboxContext.Provider value={context}>{children}</ComboboxContext.Provider>;
}

export interface ComboboxLabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement>, DataAttributes {}

export const ComboboxLabel = React.forwardRef<HTMLLabelElement, ComboboxLabelProps>(
  function ComboboxLabel(props, ref) {
    const { ids, setHasLabel } = useComboboxContext('Combobox.Label');
    React.useEffect(() => {
      setHasLabel(true);
      return () => setHasLabel(false);
    }, [setHasLabel]);
    return <label ref={ref} {...getComboboxLabelProps(ids.labelId)} {...props} />;
  },
);

ComboboxLabel.displayName = 'Combobox.Label';

export interface ComboboxInputProps
  extends
    Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue'>,
    DataAttributes {
  name?: string;
}

export const ComboboxInput = React.forwardRef<HTMLInputElement, ComboboxInputProps>(
  function ComboboxInput({ name, onChange, onKeyDown, ...props }, ref) {
    const field = useFieldContext();
    const {
      state,
      ids,
      text,
      setText,
      setFilter,
      activeId,
      setActiveId,
      setOpen,
      selectValue,
      inputRef,
      popupRef,
      hasLabel,
    } = useComboboxContext('Combobox.Input');
    const mergedRef = useComposedRefs(ref, inputRef);

    const moveActive = (direction: 1 | -1) => {
      const popup = popupRef.current;
      if (!popup) return;
      const items = Array.from(popup.querySelectorAll<HTMLElement>('[role="option"]'));
      if (items.length === 0) return;
      const current = items.findIndex((item) => item.id === activeId);
      const next = current < 0 ? (direction === 1 ? 0 : items.length - 1) : current + direction;
      const resolved = (next + items.length) % items.length;
      const item = items[resolved];
      if (!item) return;
      setActiveId(item.id);
    };

    return (
      <input
        ref={mergedRef}
        {...getComboboxInputProps(state, ids, {
          labelledBy: hasLabel ? ids.labelId : undefined,
          describedBy: getFieldDescribedBy(field),
          activeId,
        })}
        name={name ?? field?.name}
        value={text}
        onChange={(event) => {
          onChange?.(event);
          setText(event.currentTarget.value);
          setFilter(event.currentTarget.value);
          setOpen(true);
          setActiveId(undefined);
        }}
        onKeyDown={composeEventHandlers(onKeyDown, (event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            if (!state.open) {
              setOpen(true);
              return;
            }
            moveActive(event.key === 'ArrowDown' ? 1 : -1);
            return;
          }
          if (event.key === 'Escape' && state.open) {
            event.preventDefault();
            setOpen(false);
            return;
          }
          if (event.key === 'Enter' && activeId) {
            const item = document.querySelector(`#${activeId}`);
            if (!(item instanceof HTMLElement)) return;
            const value = item.dataset.value;
            if (!value) return;
            event.preventDefault();
            selectValue(value, item.textContent?.trim() ?? value);
          }
        })}
        {...props}
      />
    );
  },
);

ComboboxInput.displayName = 'Combobox.Input';

export interface ComboboxTriggerProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>, DataAttributes {}

export const ComboboxTrigger = React.forwardRef<HTMLButtonElement, ComboboxTriggerProps>(
  function ComboboxTrigger({ onClick, ...props }, ref) {
    const { state, setOpen, inputRef } = useComboboxContext('Combobox.Trigger');
    return (
      <button
        ref={ref}
        {...getComboboxTriggerProps()}
        aria-expanded={state.open ? 'true' : 'false'}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented) return;
          setOpen(!state.open);
          inputRef.current?.focus();
        }}
        {...props}
      />
    );
  },
);

ComboboxTrigger.displayName = 'Combobox.Trigger';

export interface ComboboxClearProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>, DataAttributes {}

export const ComboboxClear = React.forwardRef<HTMLButtonElement, ComboboxClearProps>(
  function ComboboxClear({ onClick, ...props }, ref) {
    const { setText, setFilter, selectValue, inputRef } = useComboboxContext('Combobox.Clear');
    return (
      <button
        ref={ref}
        {...getComboboxClearProps()}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented) return;
          selectValue(null, '');
          setText('');
          setFilter('');
          inputRef.current?.focus();
        }}
        {...props}
      />
    );
  },
);

ComboboxClear.displayName = 'Combobox.Clear';

export interface ComboboxPortalProps {
  children?: React.ReactNode;
  container?: HTMLElement | null;
}

export function ComboboxPortal({
  children,
  container,
}: ComboboxPortalProps): React.ReactElement | null {
  const { state } = useComboboxContext('Combobox.Portal');
  if (!state.open) return null;
  return <Portal container={container}>{children}</Portal>;
}

export interface ComboboxPositionerProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  placement?: FloatingPlacement;
  sideOffset?: number;
  collisionPadding?: number;
}

export const ComboboxPositioner = React.forwardRef<HTMLDivElement, ComboboxPositionerProps>(
  function ComboboxPositioner(
    { placement = 'bottom-start', sideOffset = 6, collisionPadding = 8, style, ...props },
    ref,
  ) {
    const { state, inputRef } = useComboboxContext('Combobox.Positioner');
    const positionerRef = React.useRef<HTMLDivElement>(null);
    const mergedRef = useComposedRefs(ref, positionerRef);
    const position = usePosition({
      open: state.open,
      anchorRef: inputRef,
      positionerRef,
      placement,
      sideOffset,
      collisionPadding,
    });
    return (
      <div
        ref={mergedRef}
        {...getComboboxPositionerProps({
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

ComboboxPositioner.displayName = 'Combobox.Positioner';

export interface ComboboxPopupProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const ComboboxPopup = React.forwardRef<HTMLDivElement, ComboboxPopupProps>(
  function ComboboxPopup(props, ref) {
    const { state, setOpen, inputRef, popupRef } = useComboboxContext('Combobox.Popup');
    const mergedRef = useComposedRefs(ref, popupRef);
    usePopup({
      open: state.open,
      onOpenChange: setOpen,
      anchorRef: inputRef,
      contentRef: popupRef,
    });
    if (!state.open) return null;
    return <div ref={mergedRef} {...getComboboxPopupProps(state)} {...props} />;
  },
);

ComboboxPopup.displayName = 'Combobox.Popup';

export interface ComboboxListProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const ComboboxList = React.forwardRef<HTMLDivElement, ComboboxListProps>(
  function ComboboxList(props, ref) {
    const { ids } = useComboboxContext('Combobox.List');
    return <div ref={ref} {...getComboboxListProps(ids)} {...props} />;
  },
);

ComboboxList.displayName = 'Combobox.List';

export interface ComboboxItemProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  value: string;
}

export const ComboboxItem = React.forwardRef<HTMLDivElement, ComboboxItemProps>(
  function ComboboxItem({ value, children, onClick, ...props }, ref) {
    const { state, filter, selectValue } = useComboboxContext('Combobox.Item');
    const id = useStableId();
    const label = typeof children === 'string' ? children : value;
    if (filter.length > 0 && !label.toLowerCase().includes(filter.toLowerCase())) return null;

    return (
      <div
        ref={ref}
        {...getComboboxItemProps(state.value === value, id)}
        data-value={value}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented) return;
          selectValue(value, label);
        }}
        {...props}
      >
        {children}
      </div>
    );
  },
);

ComboboxItem.displayName = 'Combobox.Item';

export interface ComboboxEmptyProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const ComboboxEmpty = React.forwardRef<HTMLDivElement, ComboboxEmptyProps>(
  function ComboboxEmpty(props, ref) {
    return <div ref={ref} {...getComboboxEmptyProps()} {...props} />;
  },
);

ComboboxEmpty.displayName = 'Combobox.Empty';

export interface ComboboxGroupProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const ComboboxGroup = React.forwardRef<HTMLDivElement, ComboboxGroupProps>(
  function ComboboxGroup(props, ref) {
    return <div ref={ref} {...getComboboxGroupProps()} {...props} />;
  },
);

ComboboxGroup.displayName = 'Combobox.Group';

export interface ComboboxGroupLabelProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const ComboboxGroupLabel = React.forwardRef<HTMLDivElement, ComboboxGroupLabelProps>(
  function ComboboxGroupLabel(props, ref) {
    const id = useStableId();
    return <div ref={ref} {...getComboboxGroupLabelProps(id)} {...props} />;
  },
);

ComboboxGroupLabel.displayName = 'Combobox.GroupLabel';

export interface ComboboxSeparatorProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const ComboboxSeparator = React.forwardRef<HTMLDivElement, ComboboxSeparatorProps>(
  function ComboboxSeparator(props, ref) {
    return <div ref={ref} {...getComboboxSeparatorProps()} {...props} />;
  },
);

ComboboxSeparator.displayName = 'Combobox.Separator';

export const Combobox = {
  Root: ComboboxRoot,
  Label: ComboboxLabel,
  Input: ComboboxInput,
  Trigger: ComboboxTrigger,
  Clear: ComboboxClear,
  Portal: ComboboxPortal,
  Positioner: ComboboxPositioner,
  Popup: ComboboxPopup,
  List: ComboboxList,
  Item: ComboboxItem,
  Empty: ComboboxEmpty,
  Group: ComboboxGroup,
  GroupLabel: ComboboxGroupLabel,
  Separator: ComboboxSeparator,
};
