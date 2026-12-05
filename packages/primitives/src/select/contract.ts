import type { FloatingAlign, FloatingSide } from '@kavo-ui/core';

import { someTrue } from '@kavo-ui/core';
import { getFieldDescribedBy, type FieldControlContext } from '../field/contract';

export interface SelectState {
  open: boolean;
  value: string | null;
  disabled?: boolean;
}

export interface SelectIds {
  triggerId: string;
  popupId: string;
}

export function getSelectIds(baseId: string): SelectIds {
  return { triggerId: `${baseId}-trigger`, popupId: `${baseId}-popup` };
}

export interface SelectTriggerOptions {
  /** The enclosing field, when `Select.Root` is rendered inside `Field.Root`. */
  field?: FieldControlContext | null;
}

export interface SelectTriggerPartProps {
  type: 'button';
  id: string;
  role: 'combobox';
  'aria-haspopup': 'listbox';
  'aria-expanded': 'true' | 'false';
  'aria-controls'?: string;
  'aria-required'?: 'true';
  'aria-invalid'?: 'true';
  'aria-describedby'?: string;
  disabled: boolean;
  'data-kavo-select-trigger': '';
  'data-state': 'open' | 'closed';
  'data-disabled'?: '';
  'data-value': string;
}

export function getSelectTriggerProps(
  state: SelectState,
  ids: SelectIds,
  options: SelectTriggerOptions = {},
): SelectTriggerPartProps {
  const { field } = options;
  const disabled = someTrue(state.disabled, field?.disabled);
  return {
    type: 'button',
    id: field?.ids.controlId ?? ids.triggerId,
    role: 'combobox',
    'aria-haspopup': 'listbox',
    'aria-expanded': state.open ? 'true' : 'false',
    'aria-controls': state.open ? ids.popupId : undefined,
    'aria-required': field?.required ? 'true' : undefined,
    'aria-invalid': field?.invalid ? 'true' : undefined,
    'aria-describedby': getFieldDescribedBy(field),
    disabled,
    'data-kavo-select-trigger': '',
    'data-state': state.open ? 'open' : 'closed',
    'data-disabled': disabled ? '' : undefined,
    'data-value': state.value ?? '',
  };
}

export interface SelectPositionerOptions {
  side?: FloatingSide;
  align?: FloatingAlign;
  positioned?: boolean;
}

export interface SelectPositionerPartProps {
  'data-kavo-select-positioner': '';
  'data-side': FloatingSide;
  'data-align': FloatingAlign;
  'data-positioned'?: '';
}

export function getSelectPositionerProps(
  options: SelectPositionerOptions = {},
): SelectPositionerPartProps {
  return {
    'data-kavo-select-positioner': '',
    'data-side': options.side ?? 'bottom',
    'data-align': options.align ?? 'start',
    'data-positioned': options.positioned ? '' : undefined,
  };
}

export interface SelectPopupPartProps {
  role: 'listbox';
  id: string;
  tabIndex: number;
  'data-kavo-select-popup': '';
  'data-state': 'open' | 'closed';
}

export function getSelectPopupProps(state: SelectState, ids: SelectIds): SelectPopupPartProps {
  return {
    role: 'listbox',
    id: ids.popupId,
    tabIndex: -1,
    'data-kavo-select-popup': '',
    'data-state': state.open ? 'open' : 'closed',
  };
}

export interface SelectItemPartProps {
  role: 'option';
  'aria-selected': 'true' | 'false';
  'aria-disabled'?: 'true';
  tabIndex: number;
  'data-kavo-select-item': '';
  'data-value': string;
  'data-state': 'selected' | 'unselected';
  'data-disabled'?: '';
}

export function getSelectItemProps(
  state: SelectState,
  value: string,
  disabled = false,
): SelectItemPartProps {
  const selected = state.value === value;
  const resolvedDisabled = someTrue(state.disabled, disabled);
  return {
    role: 'option',
    'aria-selected': selected ? 'true' : 'false',
    'aria-disabled': resolvedDisabled ? 'true' : undefined,
    tabIndex: selected ? 0 : -1,
    'data-kavo-select-item': '',
    'data-value': value,
    'data-state': selected ? 'selected' : 'unselected',
    'data-disabled': resolvedDisabled ? '' : undefined,
  };
}

export interface SelectItemIndicatorPartProps {
  'aria-hidden': true;
  'data-kavo-select-item-indicator': '';
  'data-state': 'selected' | 'unselected';
}

export function getSelectItemIndicatorProps(
  state: SelectState,
  value: string,
): SelectItemIndicatorPartProps {
  return {
    'aria-hidden': true,
    'data-kavo-select-item-indicator': '',
    'data-state': state.value === value ? 'selected' : 'unselected',
  };
}

export interface SelectGroupPartProps {
  role: 'group';
  'data-kavo-select-group': '';
}

export function getSelectGroupProps(): SelectGroupPartProps {
  return { role: 'group', 'data-kavo-select-group': '' };
}

export function getSelectGroupLabelProps(id: string): {
  id: string;
  'data-kavo-select-group-label': '';
} {
  return { id, 'data-kavo-select-group-label': '' };
}

export function getSelectSeparatorProps(): {
  role: 'separator';
  'aria-orientation': 'horizontal';
  'data-kavo-select-separator': '';
} {
  return {
    role: 'separator',
    'aria-orientation': 'horizontal',
    'data-kavo-select-separator': '',
  };
}

export function getSelectValueProps(): { 'data-kavo-select-value': '' } {
  return { 'data-kavo-select-value': '' };
}

export function getSelectIconProps(): { 'aria-hidden': true; 'data-kavo-select-icon': '' } {
  return { 'aria-hidden': true, 'data-kavo-select-icon': '' };
}

export function getSelectListKeyDownHandler(options: {
  state: SelectState;
  onClose: () => void;
  onSelect: (value: string) => void;
}): (event: { key: string; preventDefault: () => void; target: EventTarget | null }) => void {
  const { onClose, onSelect } = options;
  return (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }
    if (
      event.key !== 'ArrowDown' &&
      event.key !== 'ArrowUp' &&
      event.key !== 'Home' &&
      event.key !== 'End' &&
      event.key !== 'Enter' &&
      event.key !== ' '
    ) {
      return;
    }
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const popup = target.closest('[role="listbox"]');
    if (!popup) return;
    const items = Array.from(popup.querySelectorAll<HTMLElement>('[role="option"]')).filter(
      (item) => item.getAttribute('aria-disabled') !== 'true',
    );
    if (items.length === 0) return;
    const current = items.indexOf(target.closest<HTMLElement>('[role="option"]') ?? target);
    if (event.key === 'Enter' || event.key === ' ') {
      const value = target.closest<HTMLElement>('[role="option"]')?.dataset.value;
      if (!value) return;
      event.preventDefault();
      onSelect(value);
      onClose();
      return;
    }
    event.preventDefault();
    let next = 0;
    if (event.key === 'End') next = items.length - 1;
    else if (event.key === 'ArrowDown') next = Math.min(items.length - 1, current + 1);
    else if (event.key === 'ArrowUp') next = Math.max(0, current - 1);
    else if (event.key === 'Home') next = 0;
    items[next]?.focus();
  };
}
