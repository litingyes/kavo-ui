import { describe, expect, it } from 'vitest';
import { getFormRootProps } from './contract';

describe('form contract', () => {
  it('form.native-element: exposes the form marker', () => {
    expect(getFormRootProps()['data-kavo-form']).toBe('');
  });

  it('form.state: exposes invalid and submitting', () => {
    const props = getFormRootProps({ invalid: true, submitting: true });
    expect(props['data-invalid']).toBe('');
    expect(props['data-submitting']).toBe('');
  });

  it('form.no-validate: turns off native constraint validation when requested', () => {
    expect(getFormRootProps({ noValidate: true }).noValidate).toBe(true);
    expect(getFormRootProps({ noValidate: false }).noValidate).toBeUndefined();
    expect(getFormRootProps().noValidate).toBeUndefined();
  });
});
