import { describe, expect, it } from 'vitest';
import {
  getFieldDescriptionProps,
  getFieldErrorProps,
  getFieldItemProps,
  getFieldIds,
  getFieldLabelProps,
  getFieldRootProps,
  getFieldValidityProps,
  isFieldErrorVisible,
} from './contract';

describe('field contract', () => {
  it('field.control-id: derives every id from the base id and honours controlId', () => {
    expect(getFieldIds({ baseId: 'f1' })).toStrictEqual({
      controlId: 'f1-control',
      labelId: 'f1-label',
      descriptionId: 'f1-description',
      errorId: 'f1-error',
    });

    expect(getFieldIds({ baseId: 'f1', controlId: 'email' }).controlId).toBe('email');
  });

  it('field.label-association: the label points at the control id', () => {
    const ids = getFieldIds({ baseId: 'f1' });
    const props = getFieldLabelProps({}, ids);

    expect(props.for).toBe(ids.controlId);
    expect(props.id).toBe(ids.labelId);
  });

  it('field.label-association: an explicit htmlFor wins over the derived control id', () => {
    const ids = getFieldIds({ baseId: 'f1' });
    expect(getFieldLabelProps({}, ids, 'custom').for).toBe('custom');
  });

  it('field.description-error-association: description and error expose their ids', () => {
    const ids = getFieldIds({ baseId: 'f1' });

    expect(getFieldDescriptionProps(ids).id).toBe(ids.descriptionId);
    expect(getFieldErrorProps(ids)).toStrictEqual({
      id: ids.errorId,
      role: 'alert',
      'data-kavo-field-error': '',
    });
  });

  it('field.required-state field.disabled-readonly: reflects state on the root', () => {
    const props = getFieldRootProps({ required: true, disabled: true, readOnly: true });

    expect(props['data-kavo-field']).toBe('');
    expect(props['data-required']).toBe('');
    expect(props['data-disabled']).toBe('');
    expect(props['data-readonly']).toBe('');
    expect(props['data-invalid']).toBeUndefined();
  });

  it('field.invalid-state: an error is only visible when invalid and non-empty', () => {
    expect(isFieldErrorVisible({ invalid: true, hasContent: true })).toBe(true);
    expect(isFieldErrorVisible({ invalid: true, hasContent: false })).toBe(false);
    expect(isFieldErrorVisible({ invalid: false, hasContent: true })).toBe(false);
  });
});

describe('field state and validity contract', () => {
  it('field.state-data: exposes valid, dirty, touched, filled and focused', () => {
    const props = getFieldRootProps({
      valid: true,
      dirty: true,
      touched: true,
      filled: true,
      focused: true,
    });

    expect(props['data-valid']).toBe('');
    expect(props['data-dirty']).toBe('');
    expect(props['data-touched']).toBe('');
    expect(props['data-filled']).toBe('');
    expect(props['data-focused']).toBe('');
  });

  it('field.item: carries validity and disabled state for grouped controls', () => {
    const props = getFieldItemProps({ invalid: true, disabled: true, required: true });
    expect(props['data-kavo-field-item']).toBe('');
    expect(props['data-invalid']).toBe('');
    expect(props['data-disabled']).toBe('');
    expect(props['data-required']).toBe('');
    expect(props['data-readonly']).toBeUndefined();
  });

  it('field.validity: maps state and hides non-matching content', () => {
    const valid = getFieldValidityProps({ valid: true, filled: true }, 'valid');
    expect(valid['data-state']).toBe('valid');
    expect(valid.hidden).toBeUndefined();

    const invalid = getFieldValidityProps({ invalid: true, valid: false }, 'valid');
    expect(invalid['data-state']).toBe('invalid');
    expect(invalid.hidden).toBe(true);

    expect(getFieldValidityProps({ dirty: true }, 'dirty').hidden).toBeUndefined();
    expect(getFieldValidityProps({ dirty: false }, 'dirty').hidden).toBe(true);
  });

  it('field.error-match: match true and false override the invalid default', () => {
    expect(isFieldErrorVisible({ invalid: false, hasContent: true, match: true })).toBe(true);
    expect(isFieldErrorVisible({ invalid: true, hasContent: true, match: false })).toBe(false);
  });
});
