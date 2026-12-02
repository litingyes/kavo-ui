import * as React from 'react';

export interface NavigationMenuContextValue {
  openValue: string | null;
  setOpenValue: (value: string | null) => void;
  baseId: string;
  rootRef: React.RefObject<HTMLElement | null>;
}

export const NavigationMenuContext = React.createContext<NavigationMenuContextValue | null>(null);

export function useNavigationMenuContext(part: string): NavigationMenuContextValue {
  const context = React.useContext(NavigationMenuContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <NavigationMenu.Root>.`);
  return context;
}

export interface NavigationMenuItemContextValue {
  value: string;
  ids: { triggerId: string; contentId: string };
}

export const NavigationMenuItemContext = React.createContext<NavigationMenuItemContextValue | null>(
  null,
);

export function useNavigationMenuItemContext(part: string): NavigationMenuItemContextValue {
  const context = React.useContext(NavigationMenuItemContext);
  if (!context) {
    throw new Error(`[kavo] ${part} must be rendered inside <NavigationMenu.Item>.`);
  }
  return context;
}
