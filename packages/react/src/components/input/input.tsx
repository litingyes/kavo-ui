import {
  Input as PrimitiveInput,
  type InputProps as PrimitiveInputProps,
} from '@kavo-ui/primitives';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends Omit<PrimitiveInputProps, 'size'> {
  size?: InputSize;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { size = 'md', className, ...props },
  ref,
) {
  return (
    <PrimitiveInput ref={ref} className={cx('kavo-input', className)} data-size={size} {...props} />
  );
});

Input.displayName = 'Input';
