import * as React from 'react';

export interface FieldContextValue {
  controlId: string;
  labelId: string;
  descriptionId: string;
  errorId: string;
  invalid: boolean;
  disabled: boolean;
  required: boolean;
  readOnly: boolean;
  hasDescription: boolean;
  hasError: boolean;
  setHasDescription: (value: boolean) => void;
  setHasError: (value: boolean) => void;
}

export const FieldContext = React.createContext<FieldContextValue | null>(null);

export function useFieldContext(): FieldContextValue | null {
  return React.useContext(FieldContext);
}

export function useRequiredFieldContext(part: string): FieldContextValue {
  const context = useFieldContext();
  if (!context) {
    throw new Error(`[kavo] ${part} must be rendered inside <Field.Root>.`);
  }
  return context;
}
