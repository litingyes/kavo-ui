import { describe, expect, it } from 'vitest';
import { getFieldsetLegendProps, getFieldsetRootProps } from './contract';

describe('fieldset contract', () => {
  it('fieldset.native-element: exposes the fieldset marker and state', () => {
    const props = getFieldsetRootProps({ disabled: true, invalid: true });
    expect(props['data-kavo-fieldset']).toBe('');
    expect(props['data-disabled']).toBe('');
    expect(props['data-invalid']).toBe('');
  });

  it('fieldset.legend: marks the legend', () => {
    expect(getFieldsetLegendProps()).toStrictEqual({ 'data-kavo-fieldset-legend': '' });
  });
});
