import { describe, expect, it } from 'vitest';
import { getButtonProps } from './contract';

describe('button contract', () => {
  it('button.native-element: uses a native button with an explicit non-submit type', () => {
    const props = getButtonProps();

    expect(props.type).toBe('button');
    expect(props['data-kavo-button']).toBe('');
  });

  it('button.submit-type: keeps an explicit submit type', () => {
    expect(getButtonProps({ type: 'submit' }).type).toBe('submit');
  });

  it('button.disabled: exposes the disabled state natively and as a data attribute', () => {
    const enabled = getButtonProps();
    expect(enabled.disabled).toBe(false);
    expect(enabled['data-disabled']).toBeUndefined();

    const disabled = getButtonProps({ disabled: true });
    expect(disabled.disabled).toBe(true);
    expect(disabled['data-disabled']).toBe('');
  });

  it('button.focusable-disabled: stays focusable with aria-disabled', () => {
    const props = getButtonProps({ disabled: true, focusableWhenDisabled: true });
    expect(props.disabled).toBe(false);
    expect(props.tabIndex).toBe(0);
    expect(props['aria-disabled']).toBe('true');
    expect(props['data-disabled']).toBe('');
  });

  it('button.loading: exposes aria-busy without inventing a role', () => {
    expect(getButtonProps({ loading: true })['aria-busy']).toBe('true');
    expect(getButtonProps({ loading: false })['aria-busy']).toBeUndefined();
  });
});
