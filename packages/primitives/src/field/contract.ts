export interface FieldState {
  baseId: string;
  controlId?: string;
  invalid?: boolean;
  disabled?: boolean;
  required?: boolean;
  readOnly?: boolean;
}

export type FieldStateFlags = Omit<FieldState, 'baseId' | 'controlId'>;

export interface FieldIds {
  controlId: string;
  labelId: string;
  descriptionId: string;
  errorId: string;
}

/**
 * Derive every id the parts share. The adapter supplies `baseId` from its
 * framework's SSR-stable id source, so ids match between server and client.
 */
export function getFieldIds({
  baseId,
  controlId,
}: Pick<FieldState, 'baseId' | 'controlId'>): FieldIds {
  return {
    controlId: controlId ?? `${baseId}-control`,
    labelId: `${baseId}-label`,
    descriptionId: `${baseId}-description`,
    errorId: `${baseId}-error`,
  };
}

export interface FieldRootPartProps {
  'data-kavo-field': '';
  'data-invalid'?: '';
  'data-disabled'?: '';
  'data-required'?: '';
  'data-readonly'?: '';
}

export function getFieldRootProps(state: FieldStateFlags): FieldRootPartProps {
  return {
    'data-kavo-field': '',
    'data-invalid': state.invalid ? '' : undefined,
    'data-disabled': state.disabled ? '' : undefined,
    'data-required': state.required ? '' : undefined,
    'data-readonly': state.readOnly ? '' : undefined,
  };
}

export interface FieldLabelPartProps {
  id: string;
  for: string;
  'data-kavo-field-label': '';
  'data-required'?: '';
}

export function getFieldLabelProps(
  state: { required?: boolean },
  ids: FieldIds,
  htmlFor?: string,
): FieldLabelPartProps {
  return {
    id: ids.labelId,
    for: htmlFor ?? ids.controlId,
    'data-kavo-field-label': '',
    'data-required': state.required ? '' : undefined,
  };
}

export interface FieldDescriptionPartProps {
  id: string;
  'data-kavo-field-description': '';
}

export function getFieldDescriptionProps(ids: FieldIds, id?: string): FieldDescriptionPartProps {
  return { id: id ?? ids.descriptionId, 'data-kavo-field-description': '' };
}

export interface FieldErrorPartProps {
  id: string;
  role: 'alert';
  'data-kavo-field-error': '';
}

export function getFieldErrorProps(ids: FieldIds, id?: string): FieldErrorPartProps {
  return { id: id ?? ids.errorId, role: 'alert', 'data-kavo-field-error': '' };
}

/** An error is only announced when the field is invalid and there is text. */
export function isFieldErrorVisible(state: { invalid?: boolean; hasContent: boolean }): boolean {
  return Boolean(state.invalid) && state.hasContent;
}
