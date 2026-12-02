import {
  NumberFieldDecrement as PrimitiveNumberFieldDecrement,
  NumberFieldGroup as PrimitiveNumberFieldGroup,
  NumberFieldIncrement as PrimitiveNumberFieldIncrement,
  NumberFieldInput as PrimitiveNumberFieldInput,
  NumberFieldRoot as PrimitiveNumberFieldRoot,
  NumberFieldScrubArea as PrimitiveNumberFieldScrubArea,
  NumberFieldScrubAreaCursor as PrimitiveNumberFieldScrubAreaCursor,
  type NumberFieldDecrementProps as PrimitiveNumberFieldDecrementProps,
  type NumberFieldGroupProps as PrimitiveNumberFieldGroupProps,
  type NumberFieldIncrementProps as PrimitiveNumberFieldIncrementProps,
  type NumberFieldInputProps as PrimitiveNumberFieldInputProps,
  type NumberFieldRootProps as PrimitiveNumberFieldRootProps,
  type NumberFieldScrubAreaCursorProps as PrimitiveNumberFieldScrubAreaCursorProps,
  type NumberFieldScrubAreaProps as PrimitiveNumberFieldScrubAreaProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type NumberFieldRootProps = PrimitiveNumberFieldRootProps;

export const NumberFieldRoot = React.forwardRef<HTMLDivElement, NumberFieldRootProps>(
  function NumberFieldRoot({ className, ...props }, ref) {
    return (
      <PrimitiveNumberFieldRoot
        ref={ref}
        className={cx('kavo-number-field', className)}
        {...props}
      />
    );
  },
);

NumberFieldRoot.displayName = 'NumberField.Root';

export type NumberFieldGroupProps = PrimitiveNumberFieldGroupProps;

export const NumberFieldGroup = React.forwardRef<HTMLDivElement, NumberFieldGroupProps>(
  function NumberFieldGroup({ className, ...props }, ref) {
    return (
      <PrimitiveNumberFieldGroup
        ref={ref}
        className={cx('kavo-number-field-group', className)}
        {...props}
      />
    );
  },
);

NumberFieldGroup.displayName = 'NumberField.Group';

export type NumberFieldInputProps = PrimitiveNumberFieldInputProps;

export const NumberFieldInput = React.forwardRef<HTMLInputElement, NumberFieldInputProps>(
  function NumberFieldInput({ className, ...props }, ref) {
    return (
      <PrimitiveNumberFieldInput
        ref={ref}
        className={cx('kavo-number-field-input', className)}
        {...props}
      />
    );
  },
);

NumberFieldInput.displayName = 'NumberField.Input';

export type NumberFieldDecrementProps = PrimitiveNumberFieldDecrementProps;

export const NumberFieldDecrement = React.forwardRef<HTMLButtonElement, NumberFieldDecrementProps>(
  function NumberFieldDecrement({ className, ...props }, ref) {
    return (
      <PrimitiveNumberFieldDecrement
        ref={ref}
        className={cx('kavo-number-field-button', className)}
        {...props}
      />
    );
  },
);

NumberFieldDecrement.displayName = 'NumberField.Decrement';

export type NumberFieldIncrementProps = PrimitiveNumberFieldIncrementProps;

export const NumberFieldIncrement = React.forwardRef<HTMLButtonElement, NumberFieldIncrementProps>(
  function NumberFieldIncrement({ className, ...props }, ref) {
    return (
      <PrimitiveNumberFieldIncrement
        ref={ref}
        className={cx('kavo-number-field-button', className)}
        {...props}
      />
    );
  },
);

NumberFieldIncrement.displayName = 'NumberField.Increment';

export type NumberFieldScrubAreaProps = PrimitiveNumberFieldScrubAreaProps;

export const NumberFieldScrubArea = React.forwardRef<HTMLSpanElement, NumberFieldScrubAreaProps>(
  function NumberFieldScrubArea({ className, ...props }, ref) {
    return (
      <PrimitiveNumberFieldScrubArea
        ref={ref}
        className={cx('kavo-number-field-scrub-area', className)}
        {...props}
      />
    );
  },
);

NumberFieldScrubArea.displayName = 'NumberField.ScrubArea';

export type NumberFieldScrubAreaCursorProps = PrimitiveNumberFieldScrubAreaCursorProps;

export const NumberFieldScrubAreaCursor = React.forwardRef<
  HTMLSpanElement,
  NumberFieldScrubAreaCursorProps
>(function NumberFieldScrubAreaCursor({ className, ...props }, ref) {
  return (
    <PrimitiveNumberFieldScrubAreaCursor
      ref={ref}
      className={cx('kavo-number-field-scrub-area-cursor', className)}
      {...props}
    />
  );
});

NumberFieldScrubAreaCursor.displayName = 'NumberField.ScrubAreaCursor';

export const NumberField = {
  Root: NumberFieldRoot,
  Group: NumberFieldGroup,
  Input: NumberFieldInput,
  Decrement: NumberFieldDecrement,
  Increment: NumberFieldIncrement,
  ScrubArea: NumberFieldScrubArea,
  ScrubAreaCursor: NumberFieldScrubAreaCursor,
};
