import {
  FieldDescription as PrimitiveFieldDescription,
  FieldError as PrimitiveFieldError,
  FieldItem as PrimitiveFieldItem,
  FieldLabel as PrimitiveFieldLabel,
  FieldRoot as PrimitiveFieldRoot,
  FieldValidity as PrimitiveFieldValidity,
  useFieldContext,
  type FieldDescriptionProps as PrimitiveFieldDescriptionProps,
  type FieldErrorProps as PrimitiveFieldErrorProps,
  type FieldItemProps as PrimitiveFieldItemProps,
  type FieldLabelProps as PrimitiveFieldLabelProps,
  type FieldRootProps as PrimitiveFieldRootProps,
  type FieldValidityProps as PrimitiveFieldValidityProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';
import { Input } from '../input';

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

export type FieldControlProps = React.ComponentProps<typeof Input>;

export const FieldControl = React.forwardRef<HTMLInputElement, FieldControlProps>(
  function FieldControl({ className, ...props }, ref) {
    return <Input ref={ref} className={cx('kavo-field-control', className)} {...props} />;
  },
);

FieldControl.displayName = 'Field.Control';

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

export type FieldItemProps = PrimitiveFieldItemProps;

export const FieldItem = React.forwardRef<HTMLDivElement, FieldItemProps>(function FieldItem(
  { className, ...props },
  ref,
) {
  return <PrimitiveFieldItem ref={ref} className={cx('kavo-field-item', className)} {...props} />;
});

FieldItem.displayName = 'Field.Item';

export type FieldValidityProps = PrimitiveFieldValidityProps;

export const FieldValidity = React.forwardRef<HTMLDivElement, FieldValidityProps>(
  function FieldValidity({ className, ...props }, ref) {
    return (
      <PrimitiveFieldValidity
        ref={ref}
        className={cx('kavo-field-validity', className)}
        {...props}
      />
    );
  },
);

FieldValidity.displayName = 'Field.Validity';

export const Field = {
  Root: FieldRoot,
  Label: FieldLabel,
  Control: FieldControl,
  Description: FieldDescription,
  Error: FieldError,
  Item: FieldItem,
  Validity: FieldValidity,
};
