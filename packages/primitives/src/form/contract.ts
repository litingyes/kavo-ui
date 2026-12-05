export interface FormState {
  invalid?: boolean;
  submitting?: boolean;
  noValidate?: boolean;
}

export interface FormRootPartProps {
  'data-kavo-form': '';
  'data-invalid'?: '';
  'data-submitting'?: '';
  noValidate?: true;
}

/** A native form with consolidated state hooks for validation and submission. */
export function getFormRootProps(state: FormState = {}): FormRootPartProps {
  return {
    'data-kavo-form': '',
    'data-invalid': state.invalid ? '' : undefined,
    'data-submitting': state.submitting ? '' : undefined,
    noValidate: state.noValidate ? true : undefined,
  };
}
