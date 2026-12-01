import type { DataAttributes } from '@kavo-ui/core';
import * as React from 'react';
import { useRequiredFieldContext } from './context';

export interface FieldDescriptionProps
  extends React.HTMLAttributes<HTMLParagraphElement>, DataAttributes {}

export const FieldDescription = React.forwardRef<HTMLParagraphElement, FieldDescriptionProps>(
  function FieldDescription({ id, ...props }, ref) {
    const context = useRequiredFieldContext('Field.Description');
    const { setHasDescription } = context;

    React.useEffect(() => {
      setHasDescription(true);
      return () => setHasDescription(false);
    }, [setHasDescription]);

    return (
      <p ref={ref} id={id ?? context.descriptionId} data-kavo-field-description="" {...props} />
    );
  },
);

FieldDescription.displayName = 'Field.Description';
