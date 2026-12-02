import type { OTPFieldState } from '@kavo-ui/primitives';
import * as React from 'react';

export interface OTPFieldContextValue {
  state: OTPFieldState;
  setValue: (value: string) => void;
}

export const OTPFieldContext = React.createContext<OTPFieldContextValue | null>(null);

export function useOTPFieldContext(part: string): OTPFieldContextValue {
  const context = React.useContext(OTPFieldContext);
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <OTPField.Root>.`);
  return context;
}
