/* oxlint-disable jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/anchor-has-content, jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- nav semantics and link children come from composition; triggers are buttons. */
import type { DataAttributes } from '@kavo-ui/core';
import { composeEventHandlers } from '@kavo-ui/core';
import {
  getNavigationMenuContentProps,
  getNavigationMenuIds,
  getNavigationMenuItemProps,
  getNavigationMenuLinkProps,
  getNavigationMenuListProps,
  getNavigationMenuRootProps,
  getNavigationMenuTriggerProps,
  isNavigationMenuOpen,
  type NavigationMenuState,
} from '@kavo-ui/primitives';
import * as React from 'react';
import { useRovingFocus } from '../../runtime';
import {
  NavigationMenuContext,
  NavigationMenuItemContext,
  useNavigationMenuContext,
  useNavigationMenuItemContext,
  type NavigationMenuContextValue,
  type NavigationMenuItemContextValue,
} from './context';

export interface NavigationMenuRootProps extends React.HTMLAttributes<HTMLElement>, DataAttributes {
  defaultOpen?: string;
}

export const NavigationMenuRoot = React.forwardRef<HTMLElement, NavigationMenuRootProps>(
  function NavigationMenuRoot({ defaultOpen, onKeyDown, ...props }, ref) {
    const rootRef = React.useRef<HTMLElement>(null);
    const [openValue, setOpenValue] = React.useState<string | null>(defaultOpen ?? null);
    const baseId = React.useId();
    const closeTimer = React.useRef<number | null>(null);

    const mergedRef = React.useMemo(() => {
      return (node: HTMLElement | null) => {
        rootRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      };
    }, [ref]);

    const scheduleClose = React.useCallback(() => {
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
      closeTimer.current = window.setTimeout(() => setOpenValue(null), 150);
    }, []);
    const cancelClose = React.useCallback(() => {
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }, []);

    React.useEffect(() => {
      if (!openValue) return;
      const onPointerDown = (event: PointerEvent) => {
        if (event.target instanceof Node && rootRef.current?.contains(event.target)) return;
        setOpenValue(null);
      };
      const handleDocumentKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') setOpenValue(null);
      };
      document.addEventListener('pointerdown', onPointerDown, true);
      document.addEventListener('keydown', handleDocumentKeyDown);
      return () => {
        document.removeEventListener('pointerdown', onPointerDown, true);
        document.removeEventListener('keydown', handleDocumentKeyDown);
      };
    }, [openValue]);

    React.useEffect(() => () => cancelClose(), [cancelClose]);

    const roving = useRovingFocus({
      containerRef: rootRef,
      orientation: 'horizontal',
      selector: '[data-kavo-navigation-menu-trigger]',
    });

    const context = React.useMemo<NavigationMenuContextValue>(
      () => ({ openValue, setOpenValue, baseId, rootRef }),
      [openValue, baseId],
    );

    return (
      <NavigationMenuContext.Provider value={context}>
        <nav
          ref={mergedRef}
          {...getNavigationMenuRootProps()}
          onPointerEnter={cancelClose}
          onPointerLeave={scheduleClose}
          onKeyDown={composeEventHandlers(onKeyDown, roving.onKeyDown)}
          {...props}
        />
      </NavigationMenuContext.Provider>
    );
  },
);

NavigationMenuRoot.displayName = 'NavigationMenu.Root';

export interface NavigationMenuListProps
  extends React.HTMLAttributes<HTMLUListElement>, DataAttributes {}

export const NavigationMenuList = React.forwardRef<HTMLUListElement, NavigationMenuListProps>(
  function NavigationMenuList(props, ref) {
    return <ul ref={ref} {...getNavigationMenuListProps()} {...props} />;
  },
);

NavigationMenuList.displayName = 'NavigationMenu.List';

export interface NavigationMenuItemProps
  extends React.LiHTMLAttributes<HTMLLIElement>, DataAttributes {
  value: string;
}

export const NavigationMenuItem = React.forwardRef<HTMLLIElement, NavigationMenuItemProps>(
  function NavigationMenuItem({ value, ...props }, ref) {
    const { openValue, baseId } = useNavigationMenuContext('NavigationMenu.Item');
    const ids = React.useMemo(() => getNavigationMenuIds(baseId, value), [baseId, value]);
    const state: NavigationMenuState = { openValue };
    const context = React.useMemo<NavigationMenuItemContextValue>(
      () => ({ value, ids }),
      [value, ids],
    );
    return (
      <NavigationMenuItemContext.Provider value={context}>
        <li ref={ref} {...getNavigationMenuItemProps(state, value)} {...props} />
      </NavigationMenuItemContext.Provider>
    );
  },
);

NavigationMenuItem.displayName = 'NavigationMenu.Item';

export interface NavigationMenuTriggerProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>, DataAttributes {}

export const NavigationMenuTrigger = React.forwardRef<
  HTMLButtonElement,
  NavigationMenuTriggerProps
>(function NavigationMenuTrigger({ onClick, onPointerEnter, ...props }, ref) {
  const { openValue, setOpenValue } = useNavigationMenuContext('NavigationMenu.Trigger');
  const item = useNavigationMenuItemContext('NavigationMenu.Trigger');
  const state: NavigationMenuState = { openValue };
  const hoveredRef = React.useRef(false);
  return (
    <button
      ref={ref}
      {...getNavigationMenuTriggerProps(state, item.value, item.ids)}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (hoveredRef.current) {
          hoveredRef.current = false;
          setOpenValue(item.value);
          return;
        }
        setOpenValue(isNavigationMenuOpen(state, item.value) ? null : item.value);
      }}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        hoveredRef.current = true;
        setOpenValue(item.value);
      }}
      {...props}
    />
  );
});

NavigationMenuTrigger.displayName = 'NavigationMenu.Trigger';

export interface NavigationMenuContentProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const NavigationMenuContent = React.forwardRef<HTMLDivElement, NavigationMenuContentProps>(
  function NavigationMenuContent(props, ref) {
    const { openValue } = useNavigationMenuContext('NavigationMenu.Content');
    const item = useNavigationMenuItemContext('NavigationMenu.Content');
    const state: NavigationMenuState = { openValue };
    if (!isNavigationMenuOpen(state, item.value)) return null;
    return (
      <div ref={ref} {...getNavigationMenuContentProps(state, item.value, item.ids)} {...props} />
    );
  },
);

NavigationMenuContent.displayName = 'NavigationMenu.Content';

export interface NavigationMenuLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>, DataAttributes {}

export const NavigationMenuLink = React.forwardRef<HTMLAnchorElement, NavigationMenuLinkProps>(
  function NavigationMenuLink({ onClick, ...props }, ref) {
    const { setOpenValue } = useNavigationMenuContext('NavigationMenu.Link');
    return (
      <a
        ref={ref}
        {...getNavigationMenuLinkProps()}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) setOpenValue(null);
        }}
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
