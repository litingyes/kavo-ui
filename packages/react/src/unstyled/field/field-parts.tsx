import type { DataAttributes } from '@kavo-ui/core';
import {
  getFieldDescriptionProps,
  getFieldErrorProps,
  getFieldItemProps,
  getFieldLabelProps,
  getFieldValidityProps,
  getInputProps,
  isFieldErrorVisible,
  type FieldValidityMatch,
} from '@kavo-ui/primitives';
import * as React from 'react';
import { useRequiredFieldContext } from './context';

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
  extends React.HTMLAttributes<HTMLParagraphElement>, DataAttributes {
  /** `true` always shows the message; `false` hides it. Defaults to the field's invalid state. */
  match?: boolean;
}

export const FieldError = React.forwardRef<HTMLParagraphElement, FieldErrorProps>(
  function FieldError({ id, children, match, ...props }, ref) {
    const context = useRequiredFieldContext('Field.Error');
    const { setHasError } = context;
    const hasContent = React.Children.count(children) > 0 || context.errors.length > 0;
    const visible = isFieldErrorVisible({
      invalid: context.invalid,
      hasContent,
      match,
    });

    React.useEffect(() => {
      setHasError(visible);
      return () => setHasError(false);
    }, [setHasError, visible]);

    if (!visible) return null;

    return (
      <p ref={ref} {...getFieldErrorProps(context.ids, id)} {...props}>
        {children ?? context.errors.join(' ')}
      </p>
    );
  },
);

FieldError.displayName = 'Field.Error';

export interface FieldControlProps
  extends React.InputHTMLAttributes<HTMLInputElement>, DataAttributes {}

export const FieldControl = React.forwardRef<HTMLInputElement, FieldControlProps>(
  function FieldControl({ id, name, ...props }, ref) {
    const context = useRequiredFieldContext('Field.Control');
    return (
      <input
        ref={ref}
        {...getInputProps({
          field: context,
          id,
        })}
        name={name ?? context.name}
        {...props}
      />
    );
  },
);

FieldControl.displayName = 'Field.Control';

export interface FieldItemProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const FieldItem = React.forwardRef<HTMLDivElement, FieldItemProps>(
  function FieldItem(props, ref) {
    const context = useRequiredFieldContext('Field.Item');
    return <div ref={ref} {...getFieldItemProps(context)} {...props} />;
  },
);

FieldItem.displayName = 'Field.Item';

export interface FieldValidityProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  match?: FieldValidityMatch;
}

export const FieldValidity = React.forwardRef<HTMLDivElement, FieldValidityProps>(
  function FieldValidity({ match, ...props }, ref) {
    const context = useRequiredFieldContext('Field.Validity');
    return <div ref={ref} {...getFieldValidityProps(context, match)} {...props} />;
  },
);

FieldValidity.displayName = 'Field.Validity';
