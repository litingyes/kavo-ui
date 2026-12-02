export type ButtonType = 'button' | 'submit' | 'reset';

export interface ButtonState {
  type?: ButtonType;
  disabled?: boolean;
  loading?: boolean;
  focusableWhenDisabled?: boolean;
}

/**
 * The button contract. A native `<button>` already provides role, focus,
 * keyboard activation and disabled semantics, so the contract only pins the
 * attributes Kavo owns.
 */
export interface ButtonPartProps {
  type: ButtonType;
  disabled: boolean;
  tabIndex?: number;
  'aria-disabled'?: 'true';
  'aria-busy'?: 'true';
  'data-kavo-button': '';
  'data-disabled'?: '';
}

export function getButtonProps(state: ButtonState = {}): ButtonPartProps {
  const {
    type = 'button',
    disabled = false,
    loading = false,
    focusableWhenDisabled = false,
  } = state;
  const focusable = disabled && focusableWhenDisabled;

  return {
    type,
    disabled: disabled && !focusable,
    tabIndex: focusable ? 0 : undefined,
    'aria-disabled': focusable ? 'true' : undefined,
    'aria-busy': loading ? 'true' : undefined,
    'data-kavo-button': '',
    'data-disabled': disabled ? '' : undefined,
  };
}

/** A focusable disabled button must still block activation. */
export function shouldPreventButtonActivation(state: ButtonState): boolean {
  return Boolean(state.disabled);
}
