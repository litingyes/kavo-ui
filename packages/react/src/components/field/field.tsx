import {
  FieldDescription as PrimitiveFieldDescription,
  FieldError as PrimitiveFieldError,
  FieldLabel as PrimitiveFieldLabel,
  FieldRoot as PrimitiveFieldRoot,
  useFieldContext,
  type FieldDescriptionProps as PrimitiveFieldDescriptionProps,
  type FieldErrorProps as PrimitiveFieldErrorProps,
  type FieldLabelProps as PrimitiveFieldLabelProps,
  type FieldRootProps as PrimitiveFieldRootProps,
} from '@kavo-ui/primitives';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type FieldRootProps = PrimitiveFieldRootProps;

export const FieldRoot = React.forwardRef<HTMLDivElement, FieldRootProps>(function FieldRoot(
  { className, ...props },
  ref,
) {
  return <PrimitiveFieldRoot ref={ref} className={cx('kavo-field', className)} {...props} />;
});

FieldRoot.displayName = 'Field.Root';

export type FieldLabelProps = PrimitiveFieldLabelProps;

export const FieldLabel = React.forwardRef<HTMLLabelElement, FieldLabelProps>(function FieldLabel(
  { className, children, ...props },
  ref,
) {
  const context = useFieldContext();

  return (
    <PrimitiveFieldLabel ref={ref} className={cx('kavo-field-label', className)} {...props}>
      {children}
      {context?.required ? (
        <span className="kavo-field-required" aria-hidden="true">
          *
        </span>
      ) : null}
    </PrimitiveFieldLabel>
  );
});

FieldLabel.displayName = 'Field.Label';

export type FieldDescriptionProps = PrimitiveFieldDescriptionProps;

export const FieldDescription = React.forwardRef<HTMLParagraphElement, FieldDescriptionProps>(
  function FieldDescription({ className, ...props }, ref) {
    return (
      <PrimitiveFieldDescription
        ref={ref}
        className={cx('kavo-field-description', className)}
        {...props}
      />
    );
  },
);

FieldDescription.displayName = 'Field.Description';

export type FieldErrorProps = PrimitiveFieldErrorProps;

export const FieldError = React.forwardRef<HTMLParagraphElement, FieldErrorProps>(
  function FieldError({ className, ...props }, ref) {
    return (
      <PrimitiveFieldError ref={ref} className={cx('kavo-field-error', className)} {...props} />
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
