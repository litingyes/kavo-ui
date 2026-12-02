import type { NumberFieldState } from '@kavo-ui/primitives';
import * as React from 'react';

export interface NumberFieldContextValue {
  state: NumberFieldState;
  setValue: (value: number | null) => void;
  format?: (value: number) => string;
}

export const NumberFieldContext = React.createContext<NumberFieldContextValue | null>(null);

export function useNumberFieldContext(part: string): NumberFieldContextValue {
  const context = React.useContext(NumberFieldContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <NumberField.Root>.`);
  return context;
}
