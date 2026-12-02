import type { DataAttributes } from '@kavo-ui/core';
import { getButtonProps, shouldPreventButtonActivation } from '@kavo-ui/primitives';
import * as React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, DataAttributes {
  loading?: boolean;
  focusableWhenDisabled?: boolean;
}

/**
 * Unstyled native button. The contract owns every attribute; this binding only
 * provides the element and ref.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    type = 'button',
    disabled = false,
    loading = false,
    focusableWhenDisabled = false,
    onClick,
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      {...getButtonProps({ type, disabled, loading, focusableWhenDisabled })}
      onClick={(event) => {
        if (shouldPreventButtonActivation({ disabled })) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        onClick?.(event);
      }}
      {...props}
    />
  );
});

Button.displayName = 'Button';
