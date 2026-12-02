import type { FloatingAlign, FloatingSide } from '@kavo-ui/core';

export interface ComboboxState {
  open: boolean;
  value: string | null;
  disabled?: boolean;
}

export interface ComboboxIds {
  inputId: string;
  popupId: string;
  labelId: string;
}

export function getComboboxIds(baseId: string): ComboboxIds {
  return {
    inputId: `${baseId}-input`,
    popupId: `${baseId}-popup`,
    labelId: `${baseId}-label`,
  };
}

export interface ComboboxInputPartProps {
  role: 'combobox';
  type: 'text';
  id: string;
  autoComplete: 'off';
  'aria-autocomplete': 'list';
  'aria-expanded': 'true' | 'false';
  'aria-controls': string;
  'aria-activedescendant'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  disabled: boolean;
  'data-kavo-combobox-input': '';
  'data-state': 'open' | 'closed';
  'data-disabled'?: '';
}

export interface ComboboxInputOptions {
  labelledBy?: string;
  describedBy?: string;
  activeId?: string;
}

export function getComboboxInputProps(
  state: ComboboxState,
  ids: ComboboxIds,
  options: ComboboxInputOptions = {},
): ComboboxInputPartProps {
  return {
    role: 'combobox',
    type: 'text',
    id: ids.inputId,
    autoComplete: 'off',
    'aria-autocomplete': 'list',
    'aria-expanded': state.open ? 'true' : 'false',
    'aria-controls': ids.popupId,
    'aria-activedescendant': options.activeId,
    'aria-labelledby': options.labelledBy,
    'aria-describedby': options.describedBy,
    disabled: state.disabled ?? false,
    'data-kavo-combobox-input': '',
    'data-state': state.open ? 'open' : 'closed',
    'data-disabled': state.disabled ? '' : undefined,
  };
}

export interface ComboboxPositionerOptions {
  side?: FloatingSide;
  align?: FloatingAlign;
  positioned?: boolean;
}

export function getComboboxPositionerProps(options: ComboboxPositionerOptions = {}): {
  'data-kavo-combobox-positioner': '';
  'data-side': FloatingSide;
  'data-align': FloatingAlign;
  'data-positioned'?: '';
} {
  return {
    'data-kavo-combobox-positioner': '',
    'data-side': options.side ?? 'bottom',
    'data-align': options.align ?? 'start',
    'data-positioned': options.positioned ? '' : undefined,
  };
}

export function getComboboxPopupProps(
  state: ComboboxState,
  ids: ComboboxIds,
): {
  role: 'listbox';
  id: string;
  tabIndex: number;
  'data-kavo-combobox-popup': '';
  'data-state': 'open' | 'closed';
} {
  return {
    role: 'listbox',
    id: ids.popupId,
    tabIndex: -1,
    'data-kavo-combobox-popup': '',
    'data-state': state.open ? 'open' : 'closed',
  };
}

export function getComboboxItemProps(
  selected: boolean,
  id: string,
): {
  role: 'option';
  id: string;
  'aria-selected': 'true' | 'false';
  'data-kavo-combobox-item': '';
  'data-state': 'selected' | 'unselected';
} {
  return {
    role: 'option',
    id,
    'aria-selected': selected ? 'true' : 'false',
    'data-kavo-combobox-item': '',
    'data-state': selected ? 'selected' : 'unselected',
  };
}

export function getComboboxTriggerProps(): {
  type: 'button';
  'aria-label': string;
  'aria-haspopup': 'listbox';
  tabIndex: -1;
  'data-kavo-combobox-trigger': '';
} {
  return {
    type: 'button',
    'aria-label': 'Open options',
    'aria-haspopup': 'listbox',
    tabIndex: -1,
    'data-kavo-combobox-trigger': '',
  };
}

export function getComboboxClearProps(): {
  type: 'button';
  'aria-label': string;
  tabIndex: -1;
  'data-kavo-combobox-clear': '';
} {
  return {
    type: 'button',
    'aria-label': 'Clear',
    tabIndex: -1,
    'data-kavo-combobox-clear': '',
  };
}

export function getComboboxLabelProps(id: string): { id: string; 'data-kavo-combobox-label': '' } {
  return { id, 'data-kavo-combobox-label': '' };
}

export function getComboboxListProps(): { 'data-kavo-combobox-list': '' } {
  return { 'data-kavo-combobox-list': '' };
}

export function getComboboxEmptyProps(): {
  role: 'status';
  'data-kavo-combobox-empty': '';
} {
  return { role: 'status', 'data-kavo-combobox-empty': '' };
}

export function getComboboxGroupProps(): { role: 'group'; 'data-kavo-combobox-group': '' } {
  return { role: 'group', 'data-kavo-combobox-group': '' };
}

export function getComboboxGroupLabelProps(id: string): {
  id: string;
  'data-kavo-combobox-group-label': '';
} {
  return { id, 'data-kavo-combobox-group-label': '' };
}

export function getComboboxSeparatorProps(): {
  role: 'separator';
  'aria-orientation': 'horizontal';
  'data-kavo-combobox-separator': '';
} {
  return {
    role: 'separator',
    'aria-orientation': 'horizontal',
    'data-kavo-combobox-separator': '',
  };
}
