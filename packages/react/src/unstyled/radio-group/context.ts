import type { RadioState } from '@kavo-ui/primitives';
import * as React from 'react';

export interface RadioContextValue {
  state: RadioState;
  inputId: string;
}

export const RadioContext = React.createContext<RadioContextValue | null>(null);

export function useRadioContext(part: string): RadioContextValue {
  const context = React.useContext(RadioContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <Radio.Root>.`);
  return context;
}

export interface RadioGroupContextValue {
  value: string | null;
  setValue: (value: string) => void;
  disabled: boolean;
  readOnly: boolean;
  required: boolean;
  invalid: boolean;
  name?: string;
}

export const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(null);

export function useRadioGroupContext(part: string): RadioGroupContextValue {
  const context = React.useContext(RadioGroupContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <RadioGroup>.`);
  return context;
}
