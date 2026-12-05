import type { DataAttributes } from '@kavo-ui/core';
import { isNodeInLayerAbove } from '@kavo-ui/core';
import { getFieldIds, getFieldRootProps } from '@kavo-ui/primitives';
import * as React from 'react';
import { useComposedRefs, useIsomorphicLayoutEffect, useStableId } from '../../runtime';
import { useFormContext, type FormValues } from '../form/context';
import {
  FieldControl,
  FieldDescription,
  FieldError,
  FieldItem,
  FieldLabel,
  FieldValidity,
} from './field-parts';
import { FieldContext, type FieldContextValue } from './context';
import {
  focusFirstControl,
  isFilledValue,
  normalizeMessages,
  readControlValue,
  readFormValues,
  serializeValue,
} from './field-value';

export type ValidationMode = 'onSubmit' | 'onBlur' | 'onChange';

export type FieldValidateResult = string | string[] | null | void;

export type FieldValidate = (
  value: unknown,
  formValues: FormValues,
) => FieldValidateResult | Promise<FieldValidateResult>;

export interface FieldActions {
  validate: () => Promise<boolean>;
}

export interface FieldRootProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  id?: string;
  controlId?: string;
  name?: string;
  invalid?: boolean;
  dirty?: boolean;
  touched?: boolean;
  disabled?: boolean;
  required?: boolean;
  readOnly?: boolean;
  validate?: FieldValidate;
  validationMode?: ValidationMode;
  validationDebounceTime?: number;
  actionsRef?: React.RefObject<FieldActions | null>;
}

// oxlint-disable-next-line eslint/max-lines-per-function -- Field.Root owns the validation state machine and event wiring.
export const FieldRoot = React.forwardRef<HTMLDivElement, FieldRootProps>(function FieldRoot(
  {
    id,
    controlId,
    name,
    invalid: invalidProp,
    dirty: dirtyProp,
    touched: touchedProp,
    disabled = false,
    required = false,
    readOnly = false,
    validate,
    validationMode,
    validationDebounceTime = 0,
    actionsRef,
    ...props
  },
  ref,
) {
  const baseId = useStableId(id);
  const form = useFormContext();
  const resolvedMode = validationMode ?? form?.validationMode ?? 'onSubmit';

  const [dirtyState, setDirtyState] = React.useState(false);
  const [touchedState, setTouchedState] = React.useState(false);
  const [filledState, setFilledState] = React.useState(false);
  const [focusedState, setFocusedState] = React.useState(false);
  const [errors, setErrors] = React.useState<string[]>([]);
  const [hasDescription, setHasDescription] = React.useState(false);
  const [hasError, setHasError] = React.useState(false);

  const rootRef = React.useRef<HTMLDivElement>(null);
  const mergedRef = useComposedRefs(ref, rootRef);
  const initialValueRef = React.useRef<string>('null');
  const validationGenerationRef = React.useRef(0);
  const debounceRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const ids = React.useMemo(() => getFieldIds({ baseId, controlId }), [baseId, controlId]);
  const externalErrors = React.useMemo(() => {
    if (!name || !form) return [];
    const value = form.errors[name];
    return value ? (Array.isArray(value) ? value : [value]) : [];
  }, [form, name]);
  const allErrors = React.useMemo(() => [...externalErrors, ...errors], [externalErrors, errors]);

  const dirty = dirtyProp ?? dirtyState;
  const touched = touchedProp ?? touchedState;
  const invalid = invalidProp ?? allErrors.length > 0;
  const valid = !invalid;

  const validateField = React.useCallback(async (): Promise<boolean> => {
    const root = rootRef.current;
    const value = readControlValue(root, name);
    const generation = validationGenerationRef.current + 1;
    validationGenerationRef.current = generation;

    setFilledState(isFilledValue(value));
    setDirtyState(serializeValue(value) !== initialValueRef.current);

    if (!validate) {
      setErrors([]);
      return true;
    }

    try {
      const result = await validate(value, readFormValues(root));
      if (generation !== validationGenerationRef.current) return true;
      const next = normalizeMessages(result);
      setErrors(next);
      return next.length === 0;
    } catch (error) {
      if (generation !== validationGenerationRef.current) return true;
      setErrors([error instanceof Error ? error.message : 'Validation failed']);
      return false;
    }
  }, [name, validate]);

  const scheduleValidation = React.useCallback(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      void validateField();
    }, validationDebounceTime);
  }, [validateField, validationDebounceTime]);

  useIsomorphicLayoutEffect(() => {
    initialValueRef.current = serializeValue(readControlValue(rootRef.current, name));
    setDirtyState(false);
    setFilledState(isFilledValue(readControlValue(rootRef.current, name)));
  }, [name]);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const handleInput = (): void => {
      const value = readControlValue(root, name);
      // Defer derived field state to a transition: a synchronous re-render inside
      // this native listener resets controlled inputs before React's onChange runs.
      React.startTransition(() => {
        setFilledState(isFilledValue(value));
        setDirtyState(serializeValue(value) !== initialValueRef.current);
      });
      if (name && form) form.clearErrors(name);
      if (resolvedMode === 'onChange') scheduleValidation();
    };

    const handleFocusIn = (): void => {
      setFocusedState(true);
    };

    const handleFocusOut = (event: FocusEvent): void => {
      const related = event.relatedTarget;
      if (related instanceof Node && root.contains(related)) return;
      // Focus moving into a portaled popup opened from this field (Select,
      // future date pickers) is not the field losing focus. Layers that own
      // this field, such as the dialog it renders in, do not count.
      if (related instanceof Node && isNodeInLayerAbove(related, root)) return;
      setFocusedState(false);
      setTouchedState(true);
      if (resolvedMode === 'onBlur') void validateField();
    };

    root.addEventListener('input', handleInput);
    root.addEventListener('change', handleInput);
    root.addEventListener('focusin', handleFocusIn);
    root.addEventListener('focusout', handleFocusOut);

    return () => {
      root.removeEventListener('input', handleInput);
      root.removeEventListener('change', handleInput);
      root.removeEventListener('focusin', handleFocusIn);
      root.removeEventListener('focusout', handleFocusOut);
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [form, name, resolvedMode, scheduleValidation, validateField]);

  React.useEffect(() => {
    if (!form || !name) return;
    return form.registerField({
      name,
      validate: validateField,
      focus: () => focusFirstControl(rootRef.current),
    });
  }, [form, name, validateField]);

  useIsomorphicLayoutEffect(() => {
    if (!actionsRef) return;
    actionsRef.current = { validate: validateField };
    return () => {
      actionsRef.current = null;
    };
  }, [actionsRef, validateField]);

  const value = React.useMemo<FieldContextValue>(
    () => ({
      ids,
      name,
      invalid,
      valid,
      dirty,
      touched,
      filled: filledState,
      focused: focusedState,
      disabled,
      required,
      readOnly,
      errors: allErrors,
      hasDescription,
      hasError,
      setHasDescription,
      setHasError,
    }),
    [
      ids,
      name,
      invalid,
      valid,
      dirty,
      touched,
      filledState,
      focusedState,
      disabled,
      required,
      readOnly,
      allErrors,
      hasDescription,
      hasError,
    ],
  );

  return (
    <FieldContext.Provider value={value}>
      <div
        ref={mergedRef}
        {...getFieldRootProps({
          invalid,
          valid,
          dirty,
          touched,
          filled: filledState,
          focused: focusedState,
          disabled,
          required,
          readOnly,
        })}
        {...props}
      />
    </FieldContext.Provider>
  );
});

FieldRoot.displayName = 'Field.Root';

export {
  FieldControl,
  FieldDescription,
  FieldError,
  FieldItem,
  FieldLabel,
  FieldValidity,
  type FieldControlProps,
  type FieldDescriptionProps,
  type FieldErrorProps,
  type FieldItemProps,
  type FieldLabelProps,
  type FieldValidityProps,
} from './field-parts';

export const Field = {
  Root: FieldRoot,
  Label: FieldLabel,
  Control: FieldControl,
  Description: FieldDescription,
  Error: FieldError,
  Item: FieldItem,
  Validity: FieldValidity,
};
