import type { DataAttributes } from '@kavo-ui/core';
import { getButtonProps } from '@kavo-ui/primitives';
import * as React from 'react';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, DataAttributes {}

/**
 * Unstyled native button. The contract owns every attribute; this binding only
 * provides the element and ref.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { type = 'button', disabled, ...props },
  ref,
) {
  return <button ref={ref} {...getButtonProps({ type, disabled })} {...props} />;
});

Button.displayName = 'Button';
