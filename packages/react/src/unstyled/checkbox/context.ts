import type { CheckboxState } from '@kavo-ui/primitives';
import * as React from 'react';

export interface CheckboxContextValue {
  state: CheckboxState;
  inputId: string;
}

export const CheckboxContext = React.createContext<CheckboxContextValue | null>(null);

export function useCheckboxContext(part: string): CheckboxContextValue {
  const context = React.useContext(CheckboxContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <Checkbox.Root>.`);
  return context;
}

export interface CheckboxGroupContextValue {
  values: string[];
  allValues?: string[];
  toggleValue: (value: string, checked: boolean) => void;
  toggleAll: (checked: boolean) => void;
  disabled: boolean;
  readOnly: boolean;
  required: boolean;
  invalid: boolean;
  name?: string;
}

export const CheckboxGroupContext = React.createContext<CheckboxGroupContextValue | null>(null);

export function useCheckboxGroupContext(): CheckboxGroupContextValue | null {
  return React.useContext(CheckboxGroupContext);
}
