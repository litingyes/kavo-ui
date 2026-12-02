import type { FloatingAlign, FloatingSide } from '@kavo-ui/core';

export interface TooltipState {
  open: boolean;
}

export interface TooltipIds {
  triggerId: string;
  popupId: string;
}

export function getTooltipIds(baseId: string): TooltipIds {
  return { triggerId: `${baseId}-trigger`, popupId: `${baseId}-popup` };
}

export interface TooltipTriggerPartProps {
  type: 'button';
  id: string;
  'aria-describedby'?: string;
  'data-kavo-tooltip-trigger': '';
  'data-state': 'open' | 'closed';
}

export function getTooltipTriggerProps(
  state: TooltipState,
  ids: TooltipIds,
): TooltipTriggerPartProps {
  return {
    type: 'button',
    id: ids.triggerId,
    'aria-describedby': state.open ? ids.popupId : undefined,
    'data-kavo-tooltip-trigger': '',
    'data-state': state.open ? 'open' : 'closed',
  };
}

export interface TooltipPositionerOptions {
  side?: FloatingSide;
  align?: FloatingAlign;
  positioned?: boolean;
}

export interface TooltipPositionerPartProps {
  'data-kavo-tooltip-positioner': '';
  'data-side': FloatingSide;
  'data-align': FloatingAlign;
  'data-positioned'?: '';
}

export function getTooltipPositionerProps(
  options: TooltipPositionerOptions = {},
): TooltipPositionerPartProps {
  return {
    'data-kavo-tooltip-positioner': '',
    'data-side': options.side ?? 'top',
    'data-align': options.align ?? 'center',
    'data-positioned': options.positioned ? '' : undefined,
  };
}

export interface TooltipPopupPartProps {
  role: 'tooltip';
  id: string;
  'data-kavo-tooltip-popup': '';
  'data-state': 'open' | 'closed';
}

export function getTooltipPopupProps(state: TooltipState, ids: TooltipIds): TooltipPopupPartProps {
  return {
    role: 'tooltip',
    id: ids.popupId,
    'data-kavo-tooltip-popup': '',
    'data-state': state.open ? 'open' : 'closed',
  };
}

export function getTooltipArrowProps(): {
  'aria-hidden': true;
  'data-kavo-tooltip-arrow': '';
} {
  return { 'aria-hidden': true, 'data-kavo-tooltip-arrow': '' };
}
