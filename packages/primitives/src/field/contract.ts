export interface FieldState {
  baseId: string;
  controlId?: string;
  invalid?: boolean;
  valid?: boolean;
  dirty?: boolean;
  touched?: boolean;
  filled?: boolean;
  focused?: boolean;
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

export interface FieldControlContext {
  ids: FieldIds;
  invalid: boolean;
  disabled: boolean;
  required: boolean;
  readOnly: boolean;
  hasDescription: boolean;
  hasError: boolean;
}

/** Build the `aria-describedby` string for a control inside a field. */
export function getFieldDescribedBy(field?: FieldControlContext | null): string | undefined {
  if (!field) return undefined;
  const ids = [
    field.hasDescription ? field.ids.descriptionId : null,
    field.hasError ? field.ids.errorId : null,
  ].filter((value): value is string => Boolean(value));
  return ids.join(' ') || undefined;
}

export interface FieldRootPartProps {
  'data-kavo-field': '';
  'data-invalid'?: '';
  'data-valid'?: '';
  'data-dirty'?: '';
  'data-touched'?: '';
  'data-filled'?: '';
  'data-focused'?: '';
  'data-disabled'?: '';
  'data-required'?: '';
  'data-readonly'?: '';
}

export function getFieldRootProps(state: FieldStateFlags): FieldRootPartProps {
  return {
    'data-kavo-field': '',
    'data-invalid': state.invalid ? '' : undefined,
    'data-valid': state.valid ? '' : undefined,
    'data-dirty': state.dirty ? '' : undefined,
    'data-touched': state.touched ? '' : undefined,
    'data-filled': state.filled ? '' : undefined,
    'data-focused': state.focused ? '' : undefined,
    'data-disabled': state.disabled ? '' : undefined,
    'data-required': state.required ? '' : undefined,
    'data-readonly': state.readOnly ? '' : undefined,
  };
}

export interface FieldItemPartProps {
  'data-kavo-field-item': '';
  'data-invalid'?: '';
  'data-disabled'?: '';
  'data-required'?: '';
  'data-readonly'?: '';
}

/** A field item shares the field's validity and disabled state with a group of controls. */
export function getFieldItemProps(state: FieldStateFlags): FieldItemPartProps {
  return {
    'data-kavo-field-item': '',
    'data-invalid': state.invalid ? '' : undefined,
    'data-disabled': state.disabled ? '' : undefined,
    'data-required': state.required ? '' : undefined,
    'data-readonly': state.readOnly ? '' : undefined,
  };
}

export type FieldValidityMatch = 'valid' | 'invalid' | 'dirty' | 'touched' | 'filled' | 'focused';

export function isFieldStateMatch(state: FieldStateFlags, match?: FieldValidityMatch): boolean {
  if (!match) return true;
  return Boolean(state[match]);
}

export interface FieldValidityPartProps {
  'data-kavo-field-validity': '';
  'data-state': 'valid' | 'invalid';
  'data-valid'?: '';
  'data-invalid'?: '';
  'data-dirty'?: '';
  'data-touched'?: '';
  'data-filled'?: '';
  'data-focused'?: '';
  hidden?: true;
}

/**
 * `Field.Validity` exposes the field state to markup and conditionally hides
 * its content through `match`. This covers the render-prop use case without
 * introducing a render prop into Kavo's public API.
 */
export function getFieldValidityProps(
  state: FieldStateFlags,
  match?: FieldValidityMatch,
): FieldValidityPartProps {
  return {
    'data-kavo-field-validity': '',
    'data-state': state.invalid ? 'invalid' : 'valid',
    'data-valid': state.valid ? '' : undefined,
    'data-invalid': state.invalid ? '' : undefined,
    'data-dirty': state.dirty ? '' : undefined,
    'data-touched': state.touched ? '' : undefined,
    'data-filled': state.filled ? '' : undefined,
    'data-focused': state.focused ? '' : undefined,
    hidden: isFieldStateMatch(state, match) ? undefined : true,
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

export interface FieldErrorVisibility {
  invalid?: boolean;
  hasContent: boolean;
  match?: boolean;
}

/** An error is only announced when the field is invalid and there is text. */
export function isFieldErrorVisible({ invalid, hasContent, match }: FieldErrorVisibility): boolean {
  if (!hasContent) return false;
  if (match === false) return false;
  if (match === true) return true;
  return Boolean(invalid);
}
