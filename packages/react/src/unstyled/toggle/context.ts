import type { ToggleGroupOrientation } from '@kavo-ui/primitives';
import * as React from 'react';

export interface ToggleGroupContextValue {
  values: string[];
  multiple: boolean;
  disabled: boolean;
  orientation: ToggleGroupOrientation;
  activeValue: string | null;
  setActiveValue: (value: string) => void;
  toggle: (value: string, pressed: boolean) => void;
}

export const ToggleGroupContext = React.createContext<ToggleGroupContextValue | null>(null);

export function useToggleGroupContext(): ToggleGroupContextValue | null {
  return React.useContext(ToggleGroupContext);
}
