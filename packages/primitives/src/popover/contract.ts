import type { FloatingAlign, FloatingSide } from '@kavo-ui/core';

export interface PopoverState {
  open: boolean;
}

export interface PopoverIds {
  triggerId: string;
  popupId: string;
  titleId: string;
  descriptionId: string;
}

export function getPopoverIds(baseId: string): PopoverIds {
  return {
    triggerId: `${baseId}-trigger`,
    popupId: `${baseId}-popup`,
    titleId: `${baseId}-title`,
    descriptionId: `${baseId}-description`,
  };
}

export interface PopoverTriggerPartProps {
  type: 'button';
  id: string;
  'aria-haspopup': 'dialog';
  'aria-expanded': 'true' | 'false';
  'aria-controls'?: string;
  'data-kavo-popover-trigger': '';
  'data-state': 'open' | 'closed';
}

export function getPopoverTriggerProps(
  state: PopoverState,
  ids: PopoverIds,
): PopoverTriggerPartProps {
  return {
    type: 'button',
    id: ids.triggerId,
    'aria-haspopup': 'dialog',
    'aria-expanded': state.open ? 'true' : 'false',
    'aria-controls': state.open ? ids.popupId : undefined,
    'data-kavo-popover-trigger': '',
    'data-state': state.open ? 'open' : 'closed',
  };
}

export interface PopoverPositionerOptions {
  side?: FloatingSide;
  align?: FloatingAlign;
  positioned?: boolean;
}

export interface PopoverPositionerPartProps {
  'data-kavo-popover-positioner': '';
  'data-side': FloatingSide;
  'data-align': FloatingAlign;
  'data-positioned'?: '';
}

export function getPopoverPositionerProps(
  options: PopoverPositionerOptions = {},
): PopoverPositionerPartProps {
  return {
    'data-kavo-popover-positioner': '',
    'data-side': options.side ?? 'bottom',
    'data-align': options.align ?? 'center',
    'data-positioned': options.positioned ? '' : undefined,
  };
}

export interface PopoverPopupOptions {
  hasTitle?: boolean;
  hasDescription?: boolean;
  ariaLabel?: string;
}

export interface PopoverPopupPartProps {
  role: 'dialog';
  id: string;
  tabIndex: number;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-label'?: string;
  'data-kavo-popover-popup': '';
  'data-state': 'open' | 'closed';
}

export function getPopoverPopupProps(
  state: PopoverState,
  ids: PopoverIds,
  options: PopoverPopupOptions = {},
): PopoverPopupPartProps {
  return {
    role: 'dialog',
    id: ids.popupId,
    tabIndex: -1,
    'aria-labelledby': options.hasTitle ? ids.titleId : undefined,
    'aria-describedby': options.hasDescription ? ids.descriptionId : undefined,
    'aria-label': options.ariaLabel,
    'data-kavo-popover-popup': '',
    'data-state': state.open ? 'open' : 'closed',
  };
}

export function getPopoverTitleProps(ids: PopoverIds): {
  id: string;
  'data-kavo-popover-title': '';
} {
  return { id: ids.titleId, 'data-kavo-popover-title': '' };
}

export function getPopoverDescriptionProps(ids: PopoverIds): {
  id: string;
  'data-kavo-popover-description': '';
} {
  return { id: ids.descriptionId, 'data-kavo-popover-description': '' };
}

export function getPopoverArrowProps(): {
  'aria-hidden': true;
  'data-kavo-popover-arrow': '';
} {
  return { 'aria-hidden': true, 'data-kavo-popover-arrow': '' };
}

export function getPopoverCloseProps(type: 'button' | 'submit' | 'reset' = 'button'): {
  type: 'button' | 'submit' | 'reset';
  'data-kavo-popover-close': '';
} {
  return { type, 'data-kavo-popover-close': '' };
}
