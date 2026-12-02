import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { OTPField } from './otp-field';

describe('UI OTPField', () => {
  it('otp-field.styles: applies input and separator classes', () => {
    render(
      <OTPField.Root>
        <OTPField.Input aria-label="Code" />
        <OTPField.Separator />
      </OTPField.Root>,
    );
    expect(screen.getByRole('textbox')).toHaveClass('kavo-otp-field-input');
    expect(document.querySelector('[data-kavo-otp-field-separator]')).toHaveClass(
      'kavo-otp-field-separator',
    );
  });
});
