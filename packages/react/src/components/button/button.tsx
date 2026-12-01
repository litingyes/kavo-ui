import {
  Button as PrimitiveButton,
  type ButtonProps as PrimitiveButtonProps,
} from '@kavo-ui/primitives';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends PrimitiveButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    loading = false,
    startIcon,
    endIcon,
    disabled,
    className,
    children,
    ...props
  },
  ref,
) {
  // oxlint-disable-next-line typescript/prefer-nullish-coalescing -- boolean OR: either flag disables the button.
  const isDisabled = disabled || loading;

  return (
    <PrimitiveButton
      ref={ref}
      className={cx('kavo-button', className)}
      data-variant={variant}
      data-size={size}
      data-loading={loading ? '' : undefined}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <span className="kavo-button-spinner" aria-hidden="true" />
      ) : startIcon ? (
        <span className="kavo-button-icon" aria-hidden="true">
          {startIcon}
        </span>
      ) : null}
      {children}
      {!loading && endIcon ? (
        <span className="kavo-button-icon" aria-hidden="true">
          {endIcon}
        </span>
      ) : null}
    </PrimitiveButton>
  );
});

Button.displayName = 'Button';
