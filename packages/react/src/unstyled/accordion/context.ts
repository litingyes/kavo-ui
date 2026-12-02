import type { AccordionState } from '@kavo-ui/primitives';
import * as React from 'react';

export interface AccordionContextValue {
  state: AccordionState;
  toggleValue: (value: string, open: boolean) => void;
  keepMounted: boolean;
  hiddenUntilFound: boolean;
}

export const AccordionContext = React.createContext<AccordionContextValue | null>(null);

export function useAccordionContext(part: string): AccordionContextValue {
  const context = React.useContext(AccordionContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <Accordion.Root>.`);
  return context;
}

export interface AccordionItemContextValue {
  value: string;
  disabled: boolean;
  open: boolean;
  ids: { triggerId: string; panelId: string };
}

export const AccordionItemContext = React.createContext<AccordionItemContextValue | null>(null);

export function useAccordionItemContext(part: string): AccordionItemContextValue {
  const context = React.useContext(AccordionItemContext);
  if (!context) {
    throw new Error(`[kavo] ${part} must be rendered inside <Accordion.Item>.`);
  }
  return context;
}
