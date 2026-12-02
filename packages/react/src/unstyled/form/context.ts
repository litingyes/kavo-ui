import * as React from 'react';

export type ValidationMode = 'onSubmit' | 'onBlur' | 'onChange';

export type FormErrors = Record<string, string | string[]>;

export type FormValues = Record<string, FormDataEntryValue | FormDataEntryValue[]>;

export interface FormFieldRegistration {
  name: string;
  /** Resolve true when the field is valid. Must set the field's own errors. */
  validate: () => Promise<boolean>;
  /** Focus the control that should receive attention after a failed submit. */
  focus: () => void;
}

export interface FormContextValue {
  validationMode: ValidationMode;
  errors: FormErrors;
  clearErrors: (name?: string) => void;
  registerField: (field: FormFieldRegistration) => () => void;
  runValidation: () => Promise<boolean>;
}

export const FormContext = React.createContext<FormContextValue | null>(null);

export function useFormContext(): FormContextValue | null {
  return React.useContext(FormContext);
}

export function useRequiredFormContext(part: string): FormContextValue {
  const context = useFormContext();
  if (!context) throw new Error(`[kavo] ${part} must be rendered inside <Form>.`);
  return context;
}

export function formDataToValues(formData: FormData): FormValues {
  const values: FormValues = {};
  for (const key of new Set(formData.keys())) {
    const entries = formData.getAll(key);
    values[key] = entries.length === 1 ? (entries[0] ?? '') : entries;
  }
  return values;
}
