import { OTPField } from '@kavo-ui/react';

export function VerificationCode() {
  return (
    <OTPField.Root>
      <OTPField.Input aria-label="Verification code" />
    </OTPField.Root>
  );
}
