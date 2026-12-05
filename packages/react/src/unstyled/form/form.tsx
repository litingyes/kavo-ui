import type { DataAttributes } from '@kavo-ui/core';
import { composeEventHandlers } from '@kavo-ui/core';
import { getFormRootProps } from '@kavo-ui/primitives';
import * as React from 'react';
import {
  FormContext,
  formDataToValues,
  type FormContextValue,
  type FormErrors,
  type FormFieldRegistration,
  type FormValues,
  type ValidationMode,
} from './context';

const EMPTY_ERRORS: FormErrors = {};

export interface FormRootProps extends React.FormHTMLAttributes<HTMLFormElement>, DataAttributes {
  /** Errors returned by the server, keyed by Field.Root name. */
  errors?: FormErrors;
  onClearErrors?: (name?: string) => void;
  /** Default validation mode for descendant fields. Field.Root can override it. */
  validationMode?: ValidationMode;
  /** Called after custom validation succeeds and the submit is intercepted. */
  onFormSubmit?: (
    values: FormValues,
    event: React.SyntheticEvent<HTMLFormElement>,
  ) => Promise<void> | void;
}

export const FormRoot = React.forwardRef<HTMLFormElement, FormRootProps>(function FormRoot(
  {
    errors = EMPTY_ERRORS,
    onClearErrors,
    validationMode = 'onSubmit',
    onFormSubmit,
    onSubmit,
    noValidate,
    children,
    ...props
  },
  ref,
) {
  const fieldsRef = React.useRef(new Map<string, FormFieldRegistration>());
  const [submitting, setSubmitting] = React.useState(false);
  const submittingRef = React.useRef(false);

  const registerField = React.useCallback((field: FormFieldRegistration): (() => void) => {
    fieldsRef.current.set(field.name, field);
    return () => {
      if (fieldsRef.current.get(field.name) === field) fieldsRef.current.delete(field.name);
    };
  }, []);

  const clearErrors = React.useCallback(
    (name?: string) => {
      onClearErrors?.(name);
    },
    [onClearErrors],
  );

  const runValidation = React.useCallback(async (): Promise<boolean> => {
    const results = await Promise.all(
      [...fieldsRef.current.values()].map(async (field) => ({
        field,
        valid: await field.validate(),
      })),
    );
    const firstInvalid = results.find((result) => !result.valid)?.field;

    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    return true;
  }, []);

  const handleSubmit = React.useCallback(
    async (event: React.SyntheticEvent<HTMLFormElement>) => {
      if (!onFormSubmit || submittingRef.current) return;

      event.preventDefault();
      const form = event.currentTarget;
      const valid = await runValidation();
      if (!valid) return;

      const values = formDataToValues(new FormData(form));
      submittingRef.current = true;
      setSubmitting(true);
      try {
        await onFormSubmit(values, event);
      } finally {
        submittingRef.current = false;
        setSubmitting(false);
      }
    },
    [onFormSubmit, runValidation],
  );

  const context = React.useMemo<FormContextValue>(
    () => ({
      validationMode,
      errors,
      clearErrors,
      registerField,
      runValidation,
    }),
    [validationMode, errors, clearErrors, registerField, runValidation],
  );

  const invalid = Object.keys(errors).length > 0;
  // A custom submit handler owns validation. Native constraint validation would
  // block the submit event before Kavo's fields can render their messages.
  const resolvedNoValidate = noValidate ?? Boolean(onFormSubmit);

  return (
    <FormContext.Provider value={context}>
      <form
        ref={ref}
        {...getFormRootProps({ invalid, submitting, noValidate: resolvedNoValidate })}
        onSubmit={composeEventHandlers(onSubmit, (event) => {
          void handleSubmit(event);
        })}
        {...props}
      >
        {children}
      </form>
    </FormContext.Provider>
  );
});

FormRoot.displayName = 'Form';
