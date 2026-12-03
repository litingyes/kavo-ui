import type { MenuIds, MenuState } from '@kavo-ui/primitives';
import * as React from 'react';

export interface MenuRootHandle {
  popupRef: React.RefObject<HTMLDivElement | null>;
  triggerRef: React.RefObject<HTMLElement | null>;
  close: () => void;
}

export interface MenuContextValue {
  state: MenuState;
  ids: MenuIds;
  setOpen: (open: boolean) => void;
  /** Close the whole menu tree after selecting an item. */
  closeMenu: () => void;
  triggerRef: React.RefObject<HTMLElement | null>;
  popupRef: React.RefObject<HTMLDivElement | null>;
  closeOnSelect: boolean;
  closeParentOnEsc: boolean;
  isSubmenu: boolean;
  parent: MenuContextValue | null;
  root: MenuRootHandle;
  /** Set before closing a sibling submenu so focus is not pulled back to it. */
  suppressFocusRestoreRef: React.RefObject<boolean>;
}

export const MenuContext = React.createContext<MenuContextValue | null>(null);

export function useMenuContext(part: string): MenuContextValue {
  const context = React.useContext(MenuContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <Menu.Root>.`);
  return context;
}

export interface MenuRadioGroupContextValue {
  value: string | null;
  setValue: (value: string) => void;
}

export const MenuRadioGroupContext = React.createContext<MenuRadioGroupContextValue | null>(null);

export interface MenuSubmenuGroupValue {
  register: (id: string, close: () => void) => () => void;
  notifyOpen: (id: string) => void;
}

/** One registry per menu popup; only one child submenu may be open at a time. */
export const MenuSubmenuGroupContext = React.createContext<MenuSubmenuGroupValue | null>(null);

export interface MenuSubmenuInteractionValue {
  openFromHover: () => void;
  openFromInteraction: () => void;
  toggleFromInteraction: () => void;
  cancelHoverClose: () => void;
  scheduleHoverClose: (delay?: number) => void;
}

/** Hover timers shared by a submenu trigger and its own popup. */
export const MenuSubmenuInteractionContext =
  React.createContext<MenuSubmenuInteractionValue | null>(null);
