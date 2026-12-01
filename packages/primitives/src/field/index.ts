import { FieldDescription } from './description';
import { FieldError } from './error';
import { FieldLabel } from './label';
import { FieldRoot } from './root';

export { FieldContext, useFieldContext, useRequiredFieldContext } from './context';
export type { FieldContextValue } from './context';
export { FieldRoot, type FieldRootProps } from './root';
export { FieldLabel, type FieldLabelProps } from './label';
export { FieldDescription, type FieldDescriptionProps } from './description';
export { FieldError, type FieldErrorProps } from './error';

export const Field = {
  Root: FieldRoot,
  Label: FieldLabel,
  Description: FieldDescription,
  Error: FieldError,
};
