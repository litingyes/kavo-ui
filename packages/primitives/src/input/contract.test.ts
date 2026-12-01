import { describe, expect, it } from 'vitest';
import { getFieldIds } from '../field/contract';
import { getInputProps, type FieldLike } from './contract';

function field(overrides: Partial<FieldLike> = {}): FieldLike {
  return {
    ids: getFieldIds({ baseId: 'f1' }),
    invalid: false,
    disabled: false,
    required: false,
    readOnly: false,
    hasDescription: false,
    hasError: false,
    ...overrides,
  };
}

describe('input contract', () => {
  it('input.standalone: renders native state with no field and no ARIA noise', () => {
    const props = getInputProps();

    expect(props.id).toBeUndefined();
    expect(props.disabled).toBe(false);
    expect(props.required).toBe(false);
    expect(props.readOnly).toBe(false);
    expect(props['aria-invalid']).toBeUndefined();
    expect(props['aria-describedby']).toBeUndefined();
    expect(props['data-kavo-input']).toBe('');
  });

  it('input.label-association: adopts the field control id', () => {
    const f = field();
    expect(getInputProps({ field: f }).id).toBe(f.ids.controlId);
  });

  it('input.invalid-state: mirrors field invalid as aria-invalid and a data attribute', () => {
    const props = getInputProps({ field: field({ invalid: true }) });

    expect(props['aria-invalid']).toBe('true');
    expect(props['data-invalid']).toBe('');
  });

  it('input.description-error-association: joins description and error ids into aria-describedby', () => {
    const f = field({ hasDescription: true, hasError: true });
    const props = getInputProps({ field: f, ariaDescribedBy: 'hint' });

    expect(props['aria-describedby']).toBe(`hint ${f.ids.descriptionId} ${f.ids.errorId}`);
  });

  it('input.description-error-association: omits aria-describedby when nothing is registered', () => {
    expect(getInputProps({ field: field() })['aria-describedby']).toBeUndefined();
  });

  it('input.required-state input.disabled-readonly: falls back to the field and accepts explicit overrides', () => {
    const f = field({ required: true, disabled: true, readOnly: true });
    const inherited = getInputProps({ field: f });

    expect(inherited.required).toBe(true);
    expect(inherited.disabled).toBe(true);
    expect(inherited.readOnly).toBe(true);

    const overridden = getInputProps({
      field: f,
      required: false,
      disabled: false,
      readOnly: false,
    });
    expect(overridden.required).toBe(false);
    expect(overridden.disabled).toBe(false);
    expect(overridden.readOnly).toBe(false);
  });
});
