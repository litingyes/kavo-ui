import type { DataAttributes } from '@kavo-ui/core';
import * as React from 'react';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, DataAttributes {}

/**
 * Unstyled native button. The styled layer adds variants and sizes.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { type = 'button', disabled, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      data-kavo-button=""
      data-disabled={disabled ? '' : undefined}
      {...props}
    />
  );
});

Button.displayName = 'Button';
