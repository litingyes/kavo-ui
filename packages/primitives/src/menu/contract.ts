import type { FloatingAlign, FloatingSide } from '@kavo-ui/core';

export interface MenuState {
  open: boolean;
  disabled?: boolean;
}

export interface MenuIds {
  triggerId: string;
  popupId: string;
}

export function getMenuIds(baseId: string): MenuIds {
  return { triggerId: `${baseId}-trigger`, popupId: `${baseId}-popup` };
}

export interface MenuTriggerPartProps {
  type: 'button';
  id: string;
  'aria-haspopup': 'menu';
  'aria-expanded': 'true' | 'false';
  'aria-controls'?: string;
  disabled: boolean;
  'data-kavo-menu-trigger': '';
  'data-kavo-collection-item'?: '';
  'data-value'?: string;
  'data-state': 'open' | 'closed';
  'data-disabled'?: '';
}

export function getMenuTriggerProps(
  state: MenuState,
  ids: MenuIds,
  value?: string,
): MenuTriggerPartProps {
  return {
    type: 'button',
    id: ids.triggerId,
    'aria-haspopup': 'menu',
    'aria-expanded': state.open ? 'true' : 'false',
    'aria-controls': state.open ? ids.popupId : undefined,
    disabled: state.disabled ?? false,
    'data-kavo-menu-trigger': '',
    'data-kavo-collection-item': value ? '' : undefined,
    'data-value': value,
    'data-state': state.open ? 'open' : 'closed',
    'data-disabled': state.disabled ? '' : undefined,
  };
}

export interface MenuPositionerOptions {
  side?: FloatingSide;
  align?: FloatingAlign;
  positioned?: boolean;
}

export interface MenuPositionerPartProps {
  'data-kavo-menu-positioner': '';
  'data-side': FloatingSide;
  'data-align': FloatingAlign;
  'data-positioned'?: '';
}

export function getMenuPositionerProps(
  options: MenuPositionerOptions = {},
): MenuPositionerPartProps {
  return {
    'data-kavo-menu-positioner': '',
    'data-side': options.side ?? 'bottom',
    'data-align': options.align ?? 'start',
    'data-positioned': options.positioned ? '' : undefined,
  };
}

export interface MenuPopupPartProps {
  role: 'menu';
  id: string;
  tabIndex: number;
  'data-kavo-menu-popup': '';
  'data-state': 'open' | 'closed';
}

export function getMenuPopupProps(state: MenuState, ids: MenuIds): MenuPopupPartProps {
  return {
    role: 'menu',
    id: ids.popupId,
    tabIndex: -1,
    'data-kavo-menu-popup': '',
    'data-state': state.open ? 'open' : 'closed',
  };
}

export interface MenuItemPartProps {
  role: 'menuitem';
  tabIndex: number;
  'aria-disabled'?: 'true';
  'data-kavo-menu-item': '';
  'data-disabled'?: '';
}

export function getMenuItemProps(disabled = false): MenuItemPartProps {
  return {
    role: 'menuitem',
    tabIndex: -1,
    'aria-disabled': disabled ? 'true' : undefined,
    'data-kavo-menu-item': '',
    'data-disabled': disabled ? '' : undefined,
  };
}

export interface MenuCheckboxItemPartProps {
  role: 'menuitemcheckbox';
  'aria-checked': 'true' | 'false';
  tabIndex: number;
  'aria-disabled'?: 'true';
  'data-kavo-menu-checkbox-item': '';
  'data-state': 'checked' | 'unchecked';
  'data-disabled'?: '';
}

export function getMenuCheckboxItemProps(
  checked: boolean,
  disabled = false,
): MenuCheckboxItemPartProps {
  return {
    role: 'menuitemcheckbox',
    'aria-checked': checked ? 'true' : 'false',
    tabIndex: -1,
    'aria-disabled': disabled ? 'true' : undefined,
    'data-kavo-menu-checkbox-item': '',
    'data-state': checked ? 'checked' : 'unchecked',
    'data-disabled': disabled ? '' : undefined,
  };
}

export interface MenuRadioItemPartProps extends Omit<MenuCheckboxItemPartProps, 'role'> {
  role: 'menuitemradio';
  'data-kavo-menu-radio-item': '';
}

export function getMenuRadioItemProps(checked: boolean, disabled = false): MenuRadioItemPartProps {
  return {
    ...getMenuCheckboxItemProps(checked, disabled),
    role: 'menuitemradio',
    'data-kavo-menu-radio-item': '',
  };
}

export interface MenuGroupPartProps {
  role: 'group';
  'data-kavo-menu-group': '';
}

export function getMenuGroupProps(): MenuGroupPartProps {
  return { role: 'group', 'data-kavo-menu-group': '' };
}

export function getMenuGroupLabelProps(id: string): {
  id: string;
  'data-kavo-menu-group-label': '';
} {
  return { id, 'data-kavo-menu-group-label': '' };
}

export function getMenuSeparatorProps(): {
  role: 'separator';
  'aria-orientation': 'horizontal';
  'data-kavo-menu-separator': '';
} {
  return {
    role: 'separator',
    'aria-orientation': 'horizontal',
    'data-kavo-menu-separator': '',
  };
}

export function getMenuKeyDownHandler({
  onClose,
}: {
  onClose: () => void;
}): (event: { key: string; preventDefault: () => void; target: EventTarget | null }) => void {
  return (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const popup = target.closest('[role="menu"]');
    if (!popup) return;
    const items = Array.from(
      popup.querySelectorAll<HTMLElement>(
        '[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]',
      ),
    ).filter((item) => item.getAttribute('aria-disabled') !== 'true');
    if (items.length === 0) return;
    event.preventDefault();
    const current = items.indexOf(target.closest<HTMLElement>('[role^="menuitem"]') ?? target);
    let next = 0;
    if (event.key === 'End') next = items.length - 1;
    else if (event.key === 'ArrowDown') next = Math.min(items.length - 1, current + 1);
    else if (event.key === 'ArrowUp') next = Math.max(0, current - 1);
    else if (event.key === 'Home') next = 0;
    items[next]?.focus();
  };
}
