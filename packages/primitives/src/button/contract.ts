export type ButtonType = 'button' | 'submit' | 'reset';

export interface ButtonState {
  type?: ButtonType;
  disabled?: boolean;
}

/**
 * The button contract. A native `<button>` already provides role, focus,
 * keyboard activation and disabled semantics, so the contract only pins the
 * attributes Kavo owns.
 */
export interface ButtonPartProps {
  type: ButtonType;
  disabled: boolean;
  'data-kavo-button': '';
  'data-disabled'?: '';
}

export function getButtonProps(state: ButtonState = {}): ButtonPartProps {
  const { type = 'button', disabled = false } = state;

  return {
    type,
    disabled,
    'data-kavo-button': '',
    'data-disabled': disabled ? '' : undefined,
  };
}
