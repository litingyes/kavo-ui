import type { DataAttributes } from '@kavo-ui/core';
import { useStableId } from '../../runtime';
import {
  getFieldDescriptionProps,
  getFieldErrorProps,
  getFieldIds,
  getFieldLabelProps,
  getFieldRootProps,
  isFieldErrorVisible,
} from '@kavo-ui/primitives';
import * as React from 'react';
import { FieldContext, useRequiredFieldContext, type FieldContextValue } from './context';

export interface FieldRootProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  /** Base id used to generate the control, label, description and error ids. */
  id?: string;
  controlId?: string;
  invalid?: boolean;
  disabled?: boolean;
  required?: boolean;
  readOnly?: boolean;
}

export const FieldRoot = React.forwardRef<HTMLDivElement, FieldRootProps>(function FieldRoot(
  {
    id,
    controlId,
    invalid = false,
    disabled = false,
    required = false,
    readOnly = false,
    ...props
  },
  ref,
) {
  const baseId = useStableId(id);
  const [hasDescription, setHasDescription] = React.useState(false);
  const [hasError, setHasError] = React.useState(false);
  const ids = React.useMemo(() => getFieldIds({ baseId, controlId }), [baseId, controlId]);

  const value = React.useMemo<FieldContextValue>(
    () => ({
      ids,
      invalid,
      disabled,
      required,
      readOnly,
      hasDescription,
      hasError,
      setHasDescription,
      setHasError,
    }),
    [ids, invalid, disabled, required, readOnly, hasDescription, hasError],
  );

  return (
    <FieldContext.Provider value={value}>
      <div ref={ref} {...getFieldRootProps({ invalid, disabled, required, readOnly })} {...props} />
    </FieldContext.Provider>
  );
});

FieldRoot.displayName = 'Field.Root';

export interface FieldLabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement>, DataAttributes {}

export const FieldLabel = React.forwardRef<HTMLLabelElement, FieldLabelProps>(function FieldLabel(
  { htmlFor, ...props },
  ref,
) {
  const context = useRequiredFieldContext('Field.Label');
  // The contract speaks DOM (`for`); React needs `htmlFor`.
  const { for: resolvedFor, ...contractProps } = getFieldLabelProps(
    { required: context.required },
    context.ids,
    htmlFor,
  );

  return <label ref={ref} {...contractProps} htmlFor={resolvedFor} {...props} />;
});

FieldLabel.displayName = 'Field.Label';

export interface FieldDescriptionProps
  extends React.HTMLAttributes<HTMLParagraphElement>, DataAttributes {}

export const FieldDescription = React.forwardRef<HTMLParagraphElement, FieldDescriptionProps>(
  function FieldDescription({ id, ...props }, ref) {
    const context = useRequiredFieldContext('Field.Description');
    const { setHasDescription } = context;

    React.useEffect(() => {
      setHasDescription(true);
      return () => setHasDescription(false);
    }, [setHasDescription]);

    return <p ref={ref} {...getFieldDescriptionProps(context.ids, id)} {...props} />;
  },
);

FieldDescription.displayName = 'Field.Description';

export interface FieldErrorProps
  extends React.HTMLAttributes<HTMLParagraphElement>, DataAttributes {}

export const FieldError = React.forwardRef<HTMLParagraphElement, FieldErrorProps>(
  function FieldError({ id, children, ...props }, ref) {
    const context = useRequiredFieldContext('Field.Error');
    const { setHasError } = context;
    const hasContent = React.Children.count(children) > 0;
    const visible = isFieldErrorVisible({ invalid: context.invalid, hasContent });

    React.useEffect(() => {
      setHasError(visible);
      return () => setHasError(false);
    }, [setHasError, visible]);

    if (!visible) return null;

    return (
      <p ref={ref} {...getFieldErrorProps(context.ids, id)} {...props}>
        {children}
      </p>
    );
  },
);

FieldError.displayName = 'Field.Error';

export const Field = {
  Root: FieldRoot,
  Label: FieldLabel,
  Description: FieldDescription,
  Error: FieldError,
};
