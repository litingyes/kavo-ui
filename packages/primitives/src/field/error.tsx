import type { DataAttributes } from '@kavo-ui/core';
import * as React from 'react';
import { useRequiredFieldContext } from './context';

export interface FieldErrorProps
  extends React.HTMLAttributes<HTMLParagraphElement>, DataAttributes {}

export const FieldError = React.forwardRef<HTMLParagraphElement, FieldErrorProps>(
  function FieldError({ id, children, ...props }, ref) {
    const context = useRequiredFieldContext('Field.Error');
    const { setHasError } = context;
    const hasContent = React.Children.count(children) > 0;
    const visible = context.invalid && hasContent;

    React.useEffect(() => {
      setHasError(visible);
      return () => setHasError(false);
    }, [setHasError, visible]);

    if (!visible) return null;

    return (
      <p ref={ref} id={id ?? context.errorId} role="alert" data-kavo-field-error="" {...props}>
        {children}
      </p>
    );
  },
);

FieldError.displayName = 'Field.Error';
