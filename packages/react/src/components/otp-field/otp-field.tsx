import {
  OTPFieldInput as PrimitiveOTPFieldInput,
  OTPFieldRoot as PrimitiveOTPFieldRoot,
  OTPFieldSeparator as PrimitiveOTPFieldSeparator,
  type OTPFieldInputProps as PrimitiveOTPFieldInputProps,
  type OTPFieldRootProps as PrimitiveOTPFieldRootProps,
  type OTPFieldSeparatorProps as PrimitiveOTPFieldSeparatorProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type OTPFieldRootProps = PrimitiveOTPFieldRootProps;

export const OTPFieldRoot = React.forwardRef<HTMLDivElement, OTPFieldRootProps>(
  function OTPFieldRoot({ className, ...props }, ref) {
    return (
      <PrimitiveOTPFieldRoot ref={ref} className={cx('kavo-otp-field', className)} {...props} />
    );
  },
);

OTPFieldRoot.displayName = 'OTPField.Root';

export type OTPFieldInputProps = PrimitiveOTPFieldInputProps;

export const OTPFieldInput = React.forwardRef<HTMLInputElement, OTPFieldInputProps>(
  function OTPFieldInput({ className, ...props }, ref) {
    return (
      <PrimitiveOTPFieldInput
        ref={ref}
        className={cx('kavo-otp-field-input', className)}
        {...props}
      />
    );
  },
);

OTPFieldInput.displayName = 'OTPField.Input';

export type OTPFieldSeparatorProps = PrimitiveOTPFieldSeparatorProps;

export const OTPFieldSeparator = React.forwardRef<HTMLSpanElement, OTPFieldSeparatorProps>(
  function OTPFieldSeparator({ className, ...props }, ref) {
    return (
      <PrimitiveOTPFieldSeparator
        ref={ref}
        className={cx('kavo-otp-field-separator', className)}
        {...props}
      />
    );
  },
);

OTPFieldSeparator.displayName = 'OTPField.Separator';

export const OTPField = {
  Root: OTPFieldRoot,
  Input: OTPFieldInput,
  Separator: OTPFieldSeparator,
};
