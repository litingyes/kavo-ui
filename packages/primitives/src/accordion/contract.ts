import { someTrue } from '@kavo-ui/core';

export type AccordionOrientation = 'horizontal' | 'vertical';

export interface AccordionState {
  values: string[];
  multiple?: boolean;
  disabled?: boolean;
  orientation?: AccordionOrientation;
}

export interface AccordionIds {
  triggerId: string;
  panelId: string;
}

export function getAccordionIds(baseId: string, value: string): AccordionIds {
  const safe = value.replaceAll(/[^a-zA-Z0-9_-]/gu, '-');
  return {
    triggerId: `${baseId}-trigger-${safe}`,
    panelId: `${baseId}-panel-${safe}`,
  };
}

export function isAccordionItemOpen(values: string[], value: string): boolean {
  return values.includes(value);
}

export function getAccordionRootProps(state: AccordionState): {
  'data-kavo-accordion': '';
  'data-orientation': AccordionOrientation;
  'data-disabled'?: '';
} {
  return {
    'data-kavo-accordion': '',
    'data-orientation': state.orientation ?? 'vertical',
    'data-disabled': state.disabled ? '' : undefined,
  };
}

export interface AccordionItemPartProps {
  'data-kavo-accordion-item': '';
  'data-state': 'open' | 'closed';
  'data-disabled'?: '';
}

export function getAccordionItemProps(
  state: AccordionState,
  value: string,
  disabled = false,
): AccordionItemPartProps {
  const open = isAccordionItemOpen(state.values, value);
  return {
    'data-kavo-accordion-item': '',
    'data-state': open ? 'open' : 'closed',
    'data-disabled': state.disabled || disabled ? '' : undefined,
  };
}

export interface AccordionHeaderPartProps {
  'data-kavo-accordion-header': '';
}

export function getAccordionHeaderProps(): AccordionHeaderPartProps {
  return { 'data-kavo-accordion-header': '' };
}

export interface AccordionTriggerPartProps {
  type: 'button';
  id: string;
  'aria-expanded': 'true' | 'false';
  'aria-controls': string;
  disabled: boolean;
  'data-kavo-accordion-trigger': '';
  'data-value': string;
  'data-state': 'open' | 'closed';
  'data-disabled'?: '';
}

export function getAccordionTriggerProps(
  state: AccordionState,
  value: string,
  ids: AccordionIds,
  disabled = false,
): AccordionTriggerPartProps {
  const open = isAccordionItemOpen(state.values, value);
  const resolvedDisabled = someTrue(state.disabled, disabled);
  return {
    type: 'button',
    id: ids.triggerId,
    'aria-expanded': open ? 'true' : 'false',
    'aria-controls': ids.panelId,
    disabled: resolvedDisabled,
    'data-kavo-accordion-trigger': '',
    'data-value': value,
    'data-state': open ? 'open' : 'closed',
    'data-disabled': resolvedDisabled ? '' : undefined,
  };
}

export interface AccordionPanelOptions {
  hidden?: boolean;
  hiddenUntilFound?: boolean;
}

export interface AccordionPanelPartProps {
  role: 'region';
  id: string;
  'aria-labelledby': string;
  'data-kavo-accordion-panel': '';
  'data-state': 'open' | 'closed';
  hidden?: boolean | 'until-found';
}

export function getAccordionPanelProps(
  state: AccordionState,
  value: string,
  ids: AccordionIds,
  options: AccordionPanelOptions = {},
): AccordionPanelPartProps {
  const open = isAccordionItemOpen(state.values, value);
  const hidden = options.hidden ?? false;
  return {
    role: 'region',
    id: ids.panelId,
    'aria-labelledby': ids.triggerId,
    'data-kavo-accordion-panel': '',
    'data-state': open ? 'open' : 'closed',
    hidden: hidden ? (options.hiddenUntilFound ? 'until-found' : true) : undefined,
  };
}
