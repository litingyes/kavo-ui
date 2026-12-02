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
});
