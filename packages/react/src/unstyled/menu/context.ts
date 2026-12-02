import type { MenuIds, MenuState } from '@kavo-ui/primitives';
import * as React from 'react';

export interface MenuContextValue {
  state: MenuState;
  ids: MenuIds;
  setOpen: (open: boolean) => void;
  triggerRef: React.RefObject<HTMLElement | null>;
  popupRef: React.RefObject<HTMLDivElement | null>;
  closeOnSelect: boolean;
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
