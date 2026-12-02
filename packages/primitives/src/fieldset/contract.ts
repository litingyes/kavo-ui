export interface FieldsetState {
  disabled?: boolean;
  invalid?: boolean;
}

export interface FieldsetRootPartProps {
  'data-kavo-fieldset': '';
  'data-disabled'?: '';
  'data-invalid'?: '';
}

/** A native fieldset groups related controls; disabled state propagates natively. */
export function getFieldsetRootProps(state: FieldsetState = {}): FieldsetRootPartProps {
  return {
    'data-kavo-fieldset': '',
    'data-disabled': state.disabled ? '' : undefined,
    'data-invalid': state.invalid ? '' : undefined,
  };
}

export interface FieldsetLegendPartProps {
  'data-kavo-fieldset-legend': '';
}

export function getFieldsetLegendProps(): FieldsetLegendPartProps {
  return { 'data-kavo-fieldset-legend': '' };
}
