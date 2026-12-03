import {
  MenuCheckboxItem as PrimitiveMenuCheckboxItem,
  MenuGroup as PrimitiveMenuGroup,
  MenuGroupLabel as PrimitiveMenuGroupLabel,
  MenuItem as PrimitiveMenuItem,
  MenuLinkItem as PrimitiveMenuLinkItem,
  MenuPopup as PrimitiveMenuPopup,
  MenuPortal as PrimitiveMenuPortal,
  MenuPositioner as PrimitiveMenuPositioner,
  MenuRadioGroup as PrimitiveMenuRadioGroup,
  MenuRadioItem as PrimitiveMenuRadioItem,
  MenuRoot as PrimitiveMenuRoot,
  MenuSeparator as PrimitiveMenuSeparator,
  MenuSubmenuRoot as PrimitiveMenuSubmenuRoot,
  MenuSubmenuTrigger as PrimitiveMenuSubmenuTrigger,
  MenuTrigger as PrimitiveMenuTrigger,
  type MenuCheckboxItemProps as PrimitiveMenuCheckboxItemProps,
  type MenuGroupLabelProps as PrimitiveMenuGroupLabelProps,
  type MenuGroupProps as PrimitiveMenuGroupProps,
  type MenuItemProps as PrimitiveMenuItemProps,
  type MenuLinkItemProps as PrimitiveMenuLinkItemProps,
  type MenuPopupProps as PrimitiveMenuPopupProps,
  type MenuPortalProps as PrimitiveMenuPortalProps,
  type MenuPositionerProps as PrimitiveMenuPositionerProps,
  type MenuRadioGroupProps as PrimitiveMenuRadioGroupProps,
  type MenuRadioItemProps as PrimitiveMenuRadioItemProps,
  type MenuRootProps as PrimitiveMenuRootProps,
  type MenuSeparatorProps as PrimitiveMenuSeparatorProps,
  type MenuSubmenuRootProps as PrimitiveMenuSubmenuRootProps,
  type MenuSubmenuTriggerProps as PrimitiveMenuSubmenuTriggerProps,
  type MenuTriggerProps as PrimitiveMenuTriggerProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type MenuRootProps = PrimitiveMenuRootProps;
export const MenuRoot = PrimitiveMenuRoot;

export type MenuTriggerProps = PrimitiveMenuTriggerProps;

export const MenuTrigger = React.forwardRef<HTMLButtonElement, MenuTriggerProps>(
  function MenuTrigger({ className, ...props }, ref) {
    return (
      <PrimitiveMenuTrigger ref={ref} className={cx('kavo-menu-trigger', className)} {...props} />
    );
  },
);

MenuTrigger.displayName = 'Menu.Trigger';

export type MenuPortalProps = PrimitiveMenuPortalProps;
export const MenuPortal = PrimitiveMenuPortal;

export type MenuPositionerProps = PrimitiveMenuPositionerProps;

export const MenuPositioner = React.forwardRef<HTMLDivElement, MenuPositionerProps>(
  function MenuPositioner({ className, ...props }, ref) {
    return (
      <PrimitiveMenuPositioner
        ref={ref}
        className={cx('kavo-menu-positioner', className)}
        {...props}
      />
    );
  },
);

MenuPositioner.displayName = 'Menu.Positioner';

export type MenuPopupProps = PrimitiveMenuPopupProps;

export const MenuPopup = React.forwardRef<HTMLDivElement, MenuPopupProps>(function MenuPopup(
  { className, ...props },
  ref,
) {
  return <PrimitiveMenuPopup ref={ref} className={cx('kavo-menu-popup', className)} {...props} />;
});

MenuPopup.displayName = 'Menu.Popup';

export type MenuItemProps = PrimitiveMenuItemProps;

export const MenuItem = React.forwardRef<HTMLDivElement, MenuItemProps>(function MenuItem(
  { className, ...props },
  ref,
) {
  return <PrimitiveMenuItem ref={ref} className={cx('kavo-menu-item', className)} {...props} />;
});

MenuItem.displayName = 'Menu.Item';

export type MenuLinkItemProps = PrimitiveMenuLinkItemProps;

export const MenuLinkItem = React.forwardRef<HTMLAnchorElement, MenuLinkItemProps>(
  function MenuLinkItem({ className, ...props }, ref) {
    return (
      <PrimitiveMenuLinkItem
        ref={ref}
        className={cx('kavo-menu-item', 'kavo-menu-link-item', className)}
        {...props}
      />
    );
  },
);

MenuLinkItem.displayName = 'Menu.LinkItem';

export type MenuCheckboxItemProps = PrimitiveMenuCheckboxItemProps;

export const MenuCheckboxItem = React.forwardRef<HTMLDivElement, MenuCheckboxItemProps>(
  function MenuCheckboxItem({ className, ...props }, ref) {
    return (
      <PrimitiveMenuCheckboxItem
        ref={ref}
        className={cx('kavo-menu-item', 'kavo-menu-checkbox-item', className)}
        {...props}
      />
    );
  },
);

MenuCheckboxItem.displayName = 'Menu.CheckboxItem';

export type MenuRadioGroupProps = PrimitiveMenuRadioGroupProps;

export const MenuRadioGroup = React.forwardRef<HTMLDivElement, MenuRadioGroupProps>(
  function MenuRadioGroup({ className, ...props }, ref) {
    return (
      <PrimitiveMenuRadioGroup ref={ref} className={cx('kavo-menu-group', className)} {...props} />
    );
  },
);

MenuRadioGroup.displayName = 'Menu.RadioGroup';

export type MenuRadioItemProps = PrimitiveMenuRadioItemProps;

export const MenuRadioItem = React.forwardRef<HTMLDivElement, MenuRadioItemProps>(
  function MenuRadioItem({ className, ...props }, ref) {
    return (
      <PrimitiveMenuRadioItem
        ref={ref}
        className={cx('kavo-menu-item', 'kavo-menu-radio-item', className)}
        {...props}
      />
    );
  },
);

MenuRadioItem.displayName = 'Menu.RadioItem';

export type MenuGroupProps = PrimitiveMenuGroupProps;

export const MenuGroup = React.forwardRef<HTMLDivElement, MenuGroupProps>(function MenuGroup(
  { className, ...props },
  ref,
) {
  return <PrimitiveMenuGroup ref={ref} className={cx('kavo-menu-group', className)} {...props} />;
});

MenuGroup.displayName = 'Menu.Group';

export type MenuGroupLabelProps = PrimitiveMenuGroupLabelProps;

export const MenuGroupLabel = React.forwardRef<HTMLDivElement, MenuGroupLabelProps>(
  function MenuGroupLabel({ className, ...props }, ref) {
    return (
      <PrimitiveMenuGroupLabel
        ref={ref}
        className={cx('kavo-menu-group-label', className)}
        {...props}
      />
    );
  },
);

MenuGroupLabel.displayName = 'Menu.GroupLabel';

export type MenuSeparatorProps = PrimitiveMenuSeparatorProps;

export const MenuSeparator = React.forwardRef<HTMLDivElement, MenuSeparatorProps>(
  function MenuSeparator({ className, ...props }, ref) {
    return (
      <PrimitiveMenuSeparator
        ref={ref}
        className={cx('kavo-menu-separator', className)}
        {...props}
      />
    );
  },
);

MenuSeparator.displayName = 'Menu.Separator';

export type MenuSubmenuRootProps = PrimitiveMenuSubmenuRootProps;
export const MenuSubmenuRoot = PrimitiveMenuSubmenuRoot;

export type MenuSubmenuTriggerProps = PrimitiveMenuSubmenuTriggerProps;

export const MenuSubmenuTrigger = React.forwardRef<HTMLDivElement, MenuSubmenuTriggerProps>(
  function MenuSubmenuTrigger({ className, ...props }, ref) {
    return (
      <PrimitiveMenuSubmenuTrigger
        ref={ref}
        className={cx('kavo-menu-item', 'kavo-menu-submenu-trigger', className)}
        {...props}
      />
    );
  },
);

MenuSubmenuTrigger.displayName = 'Menu.SubmenuTrigger';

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
  SubmenuRoot: MenuSubmenuRoot,
  SubmenuTrigger: MenuSubmenuTrigger,
};
