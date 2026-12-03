import {
  ContextMenuCheckboxItem as PrimitiveContextMenuCheckboxItem,
  ContextMenuGroup as PrimitiveContextMenuGroup,
  ContextMenuGroupLabel as PrimitiveContextMenuGroupLabel,
  ContextMenuItem as PrimitiveContextMenuItem,
  ContextMenuLinkItem as PrimitiveContextMenuLinkItem,
  ContextMenuPopup as PrimitiveContextMenuPopup,
  ContextMenuPortal as PrimitiveContextMenuPortal,
  ContextMenuPositioner as PrimitiveContextMenuPositioner,
  ContextMenuRadioGroup as PrimitiveContextMenuRadioGroup,
  ContextMenuRadioItem as PrimitiveContextMenuRadioItem,
  ContextMenuRoot as PrimitiveContextMenuRoot,
  ContextMenuSeparator as PrimitiveContextMenuSeparator,
  ContextMenuTrigger as PrimitiveContextMenuTrigger,
  type ContextMenuCheckboxItemProps as PrimitiveContextMenuCheckboxItemProps,
  type ContextMenuGroupLabelProps as PrimitiveContextMenuGroupLabelProps,
  type ContextMenuGroupProps as PrimitiveContextMenuGroupProps,
  type ContextMenuItemProps as PrimitiveContextMenuItemProps,
  type ContextMenuLinkItemProps as PrimitiveContextMenuLinkItemProps,
  type ContextMenuPopupProps as PrimitiveContextMenuPopupProps,
  type ContextMenuPortalProps as PrimitiveContextMenuPortalProps,
  type ContextMenuPositionerProps as PrimitiveContextMenuPositionerProps,
  type ContextMenuRadioGroupProps as PrimitiveContextMenuRadioGroupProps,
  type ContextMenuRadioItemProps as PrimitiveContextMenuRadioItemProps,
  type ContextMenuRootProps as PrimitiveContextMenuRootProps,
  type ContextMenuSeparatorProps as PrimitiveContextMenuSeparatorProps,
  type ContextMenuTriggerProps as PrimitiveContextMenuTriggerProps,
} from '../../unstyled';
import * as React from 'react';
import {
  MenuSubmenuRoot,
  MenuSubmenuTrigger,
  type MenuSubmenuRootProps,
  type MenuSubmenuTriggerProps,
} from '../menu';
import { cx } from '../../utils/cx';

export type ContextMenuRootProps = PrimitiveContextMenuRootProps;
export const ContextMenuRoot = PrimitiveContextMenuRoot;

export type ContextMenuTriggerProps = PrimitiveContextMenuTriggerProps;

export const ContextMenuTrigger = React.forwardRef<HTMLButtonElement, ContextMenuTriggerProps>(
  function ContextMenuTrigger({ className, ...props }, ref) {
    return (
      <PrimitiveContextMenuTrigger
        ref={ref}
        className={cx('kavo-context-menu-trigger', className)}
        {...props}
      />
    );
  },
);

ContextMenuTrigger.displayName = 'ContextMenu.Trigger';

export type ContextMenuPortalProps = PrimitiveContextMenuPortalProps;
export const ContextMenuPortal = PrimitiveContextMenuPortal;

export type ContextMenuPositionerProps = PrimitiveContextMenuPositionerProps;

export const ContextMenuPositioner = React.forwardRef<HTMLDivElement, ContextMenuPositionerProps>(
  function ContextMenuPositioner({ className, ...props }, ref) {
    return (
      <PrimitiveContextMenuPositioner
        ref={ref}
        className={cx('kavo-context-menu-positioner', className)}
        {...props}
      />
    );
  },
);

ContextMenuPositioner.displayName = 'ContextMenu.Positioner';

export type ContextMenuPopupProps = PrimitiveContextMenuPopupProps;

export const ContextMenuPopup = React.forwardRef<HTMLDivElement, ContextMenuPopupProps>(
  function ContextMenuPopup({ className, ...props }, ref) {
    return (
      <PrimitiveContextMenuPopup
        ref={ref}
        className={cx('kavo-menu-popup', 'kavo-context-menu-popup', className)}
        {...props}
      />
    );
  },
);

ContextMenuPopup.displayName = 'ContextMenu.Popup';

export type ContextMenuItemProps = PrimitiveContextMenuItemProps;
export const ContextMenuItem = PrimitiveContextMenuItem;
export type ContextMenuLinkItemProps = PrimitiveContextMenuLinkItemProps;
export const ContextMenuLinkItem = PrimitiveContextMenuLinkItem;
export type ContextMenuCheckboxItemProps = PrimitiveContextMenuCheckboxItemProps;
export const ContextMenuCheckboxItem = PrimitiveContextMenuCheckboxItem;
export type ContextMenuRadioGroupProps = PrimitiveContextMenuRadioGroupProps;
export const ContextMenuRadioGroup = PrimitiveContextMenuRadioGroup;
export type ContextMenuRadioItemProps = PrimitiveContextMenuRadioItemProps;
export const ContextMenuRadioItem = PrimitiveContextMenuRadioItem;
export type ContextMenuGroupProps = PrimitiveContextMenuGroupProps;
export const ContextMenuGroup = PrimitiveContextMenuGroup;
export type ContextMenuGroupLabelProps = PrimitiveContextMenuGroupLabelProps;
export const ContextMenuGroupLabel = PrimitiveContextMenuGroupLabel;
export type ContextMenuSeparatorProps = PrimitiveContextMenuSeparatorProps;
export const ContextMenuSeparator = PrimitiveContextMenuSeparator;
export type ContextMenuSubmenuRootProps = MenuSubmenuRootProps;
export const ContextMenuSubmenuRoot = MenuSubmenuRoot;
export type ContextMenuSubmenuTriggerProps = MenuSubmenuTriggerProps;
export const ContextMenuSubmenuTrigger = MenuSubmenuTrigger;

export const ContextMenu = {
  Root: ContextMenuRoot,
  Trigger: ContextMenuTrigger,
  Portal: ContextMenuPortal,
  Positioner: ContextMenuPositioner,
  Popup: ContextMenuPopup,
  Item: ContextMenuItem,
  LinkItem: ContextMenuLinkItem,
  CheckboxItem: ContextMenuCheckboxItem,
  RadioGroup: ContextMenuRadioGroup,
  RadioItem: ContextMenuRadioItem,
  Group: ContextMenuGroup,
  GroupLabel: ContextMenuGroupLabel,
  Separator: ContextMenuSeparator,
  SubmenuRoot: ContextMenuSubmenuRoot,
  SubmenuTrigger: ContextMenuSubmenuTrigger,
};
