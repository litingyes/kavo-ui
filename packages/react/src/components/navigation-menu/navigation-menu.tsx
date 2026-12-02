import {
  NavigationMenuContent as PrimitiveNavigationMenuContent,
  NavigationMenuItem as PrimitiveNavigationMenuItem,
  NavigationMenuLink as PrimitiveNavigationMenuLink,
  NavigationMenuList as PrimitiveNavigationMenuList,
  NavigationMenuRoot as PrimitiveNavigationMenuRoot,
  NavigationMenuTrigger as PrimitiveNavigationMenuTrigger,
  type NavigationMenuContentProps as PrimitiveNavigationMenuContentProps,
  type NavigationMenuItemProps as PrimitiveNavigationMenuItemProps,
  type NavigationMenuLinkProps as PrimitiveNavigationMenuLinkProps,
  type NavigationMenuListProps as PrimitiveNavigationMenuListProps,
  type NavigationMenuRootProps as PrimitiveNavigationMenuRootProps,
  type NavigationMenuTriggerProps as PrimitiveNavigationMenuTriggerProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type NavigationMenuRootProps = PrimitiveNavigationMenuRootProps;

export const NavigationMenuRoot = React.forwardRef<HTMLElement, NavigationMenuRootProps>(
  function NavigationMenuRoot({ className, ...props }, ref) {
    return (
      <PrimitiveNavigationMenuRoot
        ref={ref}
        className={cx('kavo-navigation-menu', className)}
        {...props}
      />
    );
  },
);

NavigationMenuRoot.displayName = 'NavigationMenu.Root';

export type NavigationMenuListProps = PrimitiveNavigationMenuListProps;

export const NavigationMenuList = React.forwardRef<HTMLUListElement, NavigationMenuListProps>(
  function NavigationMenuList({ className, ...props }, ref) {
    return (
      <PrimitiveNavigationMenuList
        ref={ref}
        className={cx('kavo-navigation-menu-list', className)}
        {...props}
      />
    );
  },
);

NavigationMenuList.displayName = 'NavigationMenu.List';

export type NavigationMenuItemProps = PrimitiveNavigationMenuItemProps;

export const NavigationMenuItem = React.forwardRef<HTMLLIElement, NavigationMenuItemProps>(
  function NavigationMenuItem({ className, ...props }, ref) {
    return (
      <PrimitiveNavigationMenuItem
        ref={ref}
        className={cx('kavo-navigation-menu-item', className)}
        {...props}
      />
    );
  },
);

NavigationMenuItem.displayName = 'NavigationMenu.Item';

export type NavigationMenuTriggerProps = PrimitiveNavigationMenuTriggerProps;

export const NavigationMenuTrigger = React.forwardRef<
  HTMLButtonElement,
  NavigationMenuTriggerProps
>(function NavigationMenuTrigger({ className, ...props }, ref) {
  return (
    <PrimitiveNavigationMenuTrigger
      ref={ref}
      className={cx('kavo-navigation-menu-trigger', className)}
      {...props}
    />
  );
});

NavigationMenuTrigger.displayName = 'NavigationMenu.Trigger';

export type NavigationMenuContentProps = PrimitiveNavigationMenuContentProps;

export const NavigationMenuContent = React.forwardRef<HTMLDivElement, NavigationMenuContentProps>(
  function NavigationMenuContent({ className, ...props }, ref) {
    return (
      <PrimitiveNavigationMenuContent
        ref={ref}
        className={cx('kavo-navigation-menu-content', className)}
        {...props}
      />
    );
  },
);

NavigationMenuContent.displayName = 'NavigationMenu.Content';

export type NavigationMenuLinkProps = PrimitiveNavigationMenuLinkProps;

export const NavigationMenuLink = React.forwardRef<HTMLAnchorElement, NavigationMenuLinkProps>(
  function NavigationMenuLink({ className, ...props }, ref) {
    return (
      <PrimitiveNavigationMenuLink
        ref={ref}
        className={cx('kavo-navigation-menu-link', className)}
        {...props}
      />
    );
  },
);

NavigationMenuLink.displayName = 'NavigationMenu.Link';

export const NavigationMenu = {
  Root: NavigationMenuRoot,
  List: NavigationMenuList,
  Item: NavigationMenuItem,
  Trigger: NavigationMenuTrigger,
  Content: NavigationMenuContent,
  Link: NavigationMenuLink,
};
