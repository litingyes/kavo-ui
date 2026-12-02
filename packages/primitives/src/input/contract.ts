import { getFieldDescribedBy, type FieldControlContext } from '../field/contract';

export type FieldLike = FieldControlContext;

export interface InputState {
  /** The enclosing field, when the input is rendered inside `Field.Root`. */
  field?: FieldLike | null;
  id?: string;
  invalid?: boolean;
  disabled?: boolean;
  required?: boolean;
  readOnly?: boolean;
  ariaDescribedBy?: string;
}

export interface InputPartProps {
  id?: string;
  disabled: boolean;
  required: boolean;
  readOnly: boolean;
  'aria-invalid'?: 'true';
  'aria-describedby'?: string;
  'data-kavo-input': '';
  'data-invalid'?: '';
  'data-disabled'?: '';
  'data-readonly'?: '';
}

/**
 * The input contract. Inside a field every flag falls back to the field unless
 * the caller passes an explicit boolean. Native `disabled`/`required`/
 * `readOnly` carry the semantics; `aria-invalid` and `aria-describedby` carry
 * the state that has no native attribute.
 */
export function getInputProps(state: InputState = {}): InputPartProps {
  const { field } = state;
  const resolvedId = state.id ?? field?.ids.controlId;
  const invalid = state.invalid ?? field?.invalid ?? false;
  const disabled = state.disabled ?? field?.disabled ?? false;
  const required = state.required ?? field?.required ?? false;
  const readOnly = state.readOnly ?? field?.readOnly ?? false;

  const describedBy =
    [state.ariaDescribedBy, getFieldDescribedBy(field)]
      .filter((value): value is string => Boolean(value))
      .join(' ') || undefined;

  return {
    id: resolvedId,
    disabled,
    required,
    readOnly,
    'aria-invalid': invalid ? 'true' : undefined,
    'aria-describedby': describedBy,
    'data-kavo-input': '',
    'data-invalid': invalid ? '' : undefined,
    'data-disabled': disabled ? '' : undefined,
    'data-readonly': readOnly ? '' : undefined,
  };
}
