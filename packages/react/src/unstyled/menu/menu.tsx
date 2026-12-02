/* oxlint-disable jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events, jsx-a11y/anchor-has-content, jsx-a11y/prefer-tag-over-role, eslint/max-lines, react/refs -- roles and menu item behavior are supplied by contracts and the popup keyboard controller. */
import { createTypeahead, type DataAttributes, type FloatingPlacement } from '@kavo-ui/core';
import { composeEventHandlers, someTrue } from '@kavo-ui/core';
import {
  getMenuCheckboxItemProps,
  getMenuGroupLabelProps,
  getMenuGroupProps,
  getMenuIds,
  getMenuItemProps,
  getMenuKeyDownHandler,
  getMenuPopupProps,
  getMenuPositionerProps,
  getMenuRadioItemProps,
  getMenuSeparatorProps,
  getMenuTriggerProps,
  type MenuState,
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
import {
  MenuContext,
  MenuRadioGroupContext,
  useMenuContext,
  type MenuContextValue,
  type MenuRadioGroupContextValue,
} from './context';

export interface MenuRootProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  closeOnSelect?: boolean;
  children?: React.ReactNode;
}

export function MenuRoot({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  closeOnSelect = true,
  children,
}: MenuRootProps): React.ReactElement {
  const [open, setOpen] = useControllableState({
    value: controlledOpen,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
    name: 'Menu',
  });
  const triggerRef = React.useRef<HTMLElement>(null);
  const popupRef = React.useRef<HTMLDivElement>(null);
  const baseId = useStableId();
  const ids = React.useMemo(() => getMenuIds(baseId), [baseId]);
  const state = React.useMemo<MenuState>(() => ({ open, disabled }), [open, disabled]);
  const context = React.useMemo<MenuContextValue>(
    () => ({ state, ids, setOpen, triggerRef, popupRef, closeOnSelect }),
    [state, ids, setOpen, closeOnSelect],
  );
  return <MenuContext.Provider value={context}>{children}</MenuContext.Provider>;
}

export interface MenuTriggerProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>, DataAttributes {
  value?: string;
}

export const MenuTrigger = React.forwardRef<HTMLButtonElement, MenuTriggerProps>(
  function MenuTrigger({ value, onClick, onKeyDown, ...props }, ref) {
    const { state, ids, setOpen, triggerRef } = useMenuContext('Menu.Trigger');
    const mergedRef = useComposedRefs(ref, triggerRef);
    return (
      <button
        ref={mergedRef}
        {...getMenuTriggerProps(state, ids, value ?? ids.triggerId)}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented) return;
          setOpen(!state.open);
        }}
        onKeyDown={composeEventHandlers(onKeyDown, (event) => {
          if (event.key === 'ArrowDown') {
            event.preventDefault();
            setOpen(true);
          }
        })}
        {...props}
      />
    );
  },
);

MenuTrigger.displayName = 'Menu.Trigger';

export interface MenuPortalProps {
  children?: React.ReactNode;
  container?: HTMLElement | null;
}

export function MenuPortal({ children, container }: MenuPortalProps): React.ReactElement | null {
  const { state } = useMenuContext('Menu.Portal');
  if (!state.open) return null;
  return <Portal container={container}>{children}</Portal>;
}

export interface MenuPositionerProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  placement?: FloatingPlacement;
  sideOffset?: number;
  alignOffset?: number;
  collisionPadding?: number;
}

export const MenuPositioner = React.forwardRef<HTMLDivElement, MenuPositionerProps>(
  function MenuPositioner(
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
    const { state, triggerRef } = useMenuContext('Menu.Positioner');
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
        {...getMenuPositionerProps({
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

MenuPositioner.displayName = 'Menu.Positioner';

function getMenuTypeaheadItems(container: HTMLElement | null): {
  element: HTMLElement;
  text: string;
  disabled: boolean;
}[] {
  if (!container) return [];
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      '[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]',
    ),
  ).map((element) => ({
    element,
    text: element.textContent?.trim() ?? '',
    disabled: element.getAttribute('aria-disabled') === 'true',
  }));
}

export interface MenuPopupProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const MenuPopup = React.forwardRef<HTMLDivElement, MenuPopupProps>(function MenuPopup(
  { onKeyDown, ...props },
  ref,
) {
  const { state, ids, setOpen, triggerRef, popupRef } = useMenuContext('Menu.Popup');
  const mergedRef = useComposedRefs(ref, popupRef);
  usePopup({
    open: state.open,
    onOpenChange: setOpen,
    anchorRef: triggerRef,
    contentRef: popupRef,
  });
  useFocusScope({ active: state.open, nodeRef: popupRef, restoreFocusRef: triggerRef });
  const typeahead = React.useMemo(() => createTypeahead(), []);
  React.useEffect(() => () => typeahead.clear(), [typeahead]);
  useIsomorphicLayoutEffect(() => {
    if (!state.open) return;
    popupRef.current
      ?.querySelector<HTMLElement>(
        '[role="menuitem"]:not([aria-disabled="true"]), [role="menuitemcheckbox"]:not([aria-disabled="true"]), [role="menuitemradio"]:not([aria-disabled="true"])',
      )
      ?.focus();
  }, [state.open]);
  const keyDown = getMenuKeyDownHandler({ onClose: () => setOpen(false) });
  if (!state.open) return null;
  return (
    <div
      ref={mergedRef}
      {...getMenuPopupProps(state, ids)}
      onKeyDown={composeEventHandlers(onKeyDown, (event) => {
        const match = typeahead.handleKey(event, getMenuTypeaheadItems(popupRef.current));
        if (match) {
          event.preventDefault();
          match.focus();
          return;
        }
        keyDown({
          key: event.key,
          preventDefault: () => event.preventDefault(),
          target: event.target,
        });
      })}
      {...props}
    />
  );
});

MenuPopup.displayName = 'Menu.Popup';

export interface MenuItemProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  disabled?: boolean;
  onSelect?: (event: React.MouseEvent<HTMLDivElement>) => void;
}

export const MenuItem = React.forwardRef<HTMLDivElement, MenuItemProps>(function MenuItem(
  { disabled = false, onSelect, onClick, ...props },
  ref,
) {
  const { state, setOpen, closeOnSelect } = useMenuContext('Menu.Item');
  const resolvedDisabled = someTrue(state.disabled, disabled);
  return (
    <div
      ref={ref}
      {...getMenuItemProps(resolvedDisabled)}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || resolvedDisabled) return;
        onSelect?.(event);
        if (closeOnSelect) setOpen(false);
      }}
      {...props}
    />
  );
});

MenuItem.displayName = 'Menu.Item';

export interface MenuLinkItemProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>, DataAttributes {
  disabled?: boolean;
}

export const MenuLinkItem = React.forwardRef<HTMLAnchorElement, MenuLinkItemProps>(
  function MenuLinkItem({ disabled = false, onClick, ...props }, ref) {
    const { state, setOpen, closeOnSelect } = useMenuContext('Menu.LinkItem');
    const resolvedDisabled = someTrue(state.disabled, disabled);
    return (
      <a
        ref={ref}
        role="menuitem"
        tabIndex={-1}
        aria-disabled={resolvedDisabled ? 'true' : undefined}
        data-kavo-menu-item=""
        data-disabled={resolvedDisabled ? '' : undefined}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented || resolvedDisabled) {
            event.preventDefault();
            return;
          }
          if (closeOnSelect) setOpen(false);
        }}
        {...props}
      />
    );
  },
);

MenuLinkItem.displayName = 'Menu.LinkItem';

export interface MenuCheckboxItemProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
}

export const MenuCheckboxItem = React.forwardRef<HTMLDivElement, MenuCheckboxItemProps>(
  function MenuCheckboxItem(
    {
      checked: controlledChecked,
      defaultChecked = false,
      onCheckedChange,
      disabled = false,
      onClick,
      ...props
    },
    ref,
  ) {
    const { state } = useMenuContext('Menu.CheckboxItem');
    const [uncontrolled, setUncontrolled] = useControllableState({
      value: controlledChecked,
      defaultValue: defaultChecked,
      onChange: onCheckedChange,
      name: 'Menu.CheckboxItem',
    });
    const resolvedDisabled = someTrue(state.disabled, disabled);
    return (
      <div
        ref={ref}
        {...getMenuCheckboxItemProps(uncontrolled, resolvedDisabled)}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented || resolvedDisabled) return;
          setUncontrolled(!uncontrolled);
        }}
        {...props}
      />
    );
  },
);

MenuCheckboxItem.displayName = 'Menu.CheckboxItem';

export interface MenuRadioGroupProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export const MenuRadioGroup = React.forwardRef<HTMLDivElement, MenuRadioGroupProps>(
  function MenuRadioGroup(
    { value: controlledValue, defaultValue = '', onValueChange, ...props },
    ref,
  ) {
    const [value, setValue] = useControllableState({
      value: controlledValue,
      defaultValue,
      onChange: onValueChange,
      name: 'Menu.RadioGroup',
    });
    const context = React.useMemo<MenuRadioGroupContextValue>(
      () => ({ value, setValue }),
      [value, setValue],
    );
    return (
      <MenuRadioGroupContext.Provider value={context}>
        <div ref={ref} role="group" {...props} />
      </MenuRadioGroupContext.Provider>
    );
  },
);

MenuRadioGroup.displayName = 'Menu.RadioGroup';

export interface MenuRadioItemProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  value: string;
  disabled?: boolean;
}

export const MenuRadioItem = React.forwardRef<HTMLDivElement, MenuRadioItemProps>(
  function MenuRadioItem({ value, disabled = false, onClick, ...props }, ref) {
    const { state, setOpen } = useMenuContext('Menu.RadioItem');
    const group = React.useContext(MenuRadioGroupContext);
    const resolvedDisabled = someTrue(state.disabled, disabled);
    const checked = group?.value === value;
    return (
      <div
        ref={ref}
        {...getMenuRadioItemProps(checked, resolvedDisabled)}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented || resolvedDisabled) return;
          group?.setValue(value);
          setOpen(false);
        }}
        {...props}
      />
    );
  },
);

MenuRadioItem.displayName = 'Menu.RadioItem';

export interface MenuGroupProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const MenuGroup = React.forwardRef<HTMLDivElement, MenuGroupProps>(
  function MenuGroup(props, ref) {
    return <div ref={ref} {...getMenuGroupProps()} {...props} />;
  },
);

MenuGroup.displayName = 'Menu.Group';

export interface MenuGroupLabelProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const MenuGroupLabel = React.forwardRef<HTMLDivElement, MenuGroupLabelProps>(
  function MenuGroupLabel(props, ref) {
    const id = useStableId();
    return <div ref={ref} {...getMenuGroupLabelProps(id)} {...props} />;
  },
);

MenuGroupLabel.displayName = 'Menu.GroupLabel';

export interface MenuSeparatorProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const MenuSeparator = React.forwardRef<HTMLDivElement, MenuSeparatorProps>(
  function MenuSeparator(props, ref) {
    return <div ref={ref} {...getMenuSeparatorProps()} {...props} />;
  },
);

MenuSeparator.displayName = 'Menu.Separator';

export const Menu = {
  Root: MenuRoot,
  Trigger: MenuTrigger,
  Portal: MenuPortal,
  Positioner: MenuPositioner,
  Popup: MenuPopup,
  Item: MenuItem,
  LinkItem: MenuLinkItem,
  CheckboxItem: MenuCheckboxItem,
  RadioGroup: MenuRadioGroup,
  RadioItem: MenuRadioItem,
  Group: MenuGroup,
  GroupLabel: MenuGroupLabel,
  Separator: MenuSeparator,
};
