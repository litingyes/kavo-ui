import {
  FormRoot as PrimitiveFormRoot,
  type FormRootProps as PrimitiveFormRootProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type FormRootProps = PrimitiveFormRootProps;

export const FormRoot = React.forwardRef<HTMLFormElement, FormRootProps>(function FormRoot(
  { className, ...props },
  ref,
) {
  return <PrimitiveFormRoot ref={ref} className={cx('kavo-form', className)} {...props} />;
});

FormRoot.displayName = 'Form';

export const Form = FormRoot;
