import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Field, type FieldActions, type FieldValidate } from './index';
import { FormRoot } from '../form';
import type { FormValues } from '../form/context';

function EmailField({
  mode = 'onBlur',
  validate,
  debounce = 0,
}: {
  mode?: 'onSubmit' | 'onBlur' | 'onChange';
  validate?: FieldValidate;
  debounce?: number;
}): React.ReactElement {
  return (
    <Field.Root
      name="email"
      validationMode={mode}
      validationDebounceTime={debounce}
      validate={validate}
    >
      <Field.Label>Email</Field.Label>
      <Field.Control type="email" />
      <Field.Description>We never share it.</Field.Description>
      <Field.Error />
    </Field.Root>
  );
}

const requiredEmail: FieldValidate = (value) =>
  typeof value === 'string' && value.length > 0 ? undefined : 'Email is required.';

const asyncEmail: FieldValidate = async () => {
  await Promise.resolve();
  return 'Email is not available.';
};

describe('Field validation and state', () => {
  it('field.validation-on-blur: validates after blur and wires the error', async () => {
    render(<EmailField validate={requiredEmail} />);
    const input = screen.getByLabelText('Email');
    const root = input.closest('[data-kavo-field]');

    expect(root).not.toHaveAttribute('data-touched');

    input.focus();
    input.blur();

    const error = await screen.findByRole('alert');
    expect(error).toHaveTextContent('Email is required.');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(root).toHaveAttribute('data-invalid');
    expect(root).toHaveAttribute('data-touched');

    await waitFor(() => expect(input.getAttribute('aria-describedby')).toContain(error.id));
  });

  it('field.validation-on-change: validates while typing with debounce', async () => {
    render(<EmailField mode="onChange" debounce={5} validate={requiredEmail} />);
    const input = screen.getByLabelText('Email');

    await userEvent.type(input, 'a');
    await userEvent.clear(input);

    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Email is required.'));
  });

  it('field.async-validation: awaits a promise before showing the error', async () => {
    render(<EmailField validate={asyncEmail} />);
    const input = screen.getByLabelText('Email');
    input.focus();
    input.blur();

    expect(await screen.findByRole('alert')).toHaveTextContent('Email is not available.');
  });

  it('field.dirty-touched-filled: tracks input state', async () => {
    render(<EmailField validate={requiredEmail} />);
    const input = screen.getByLabelText('Email');
    const root = input.closest('[data-kavo-field]');

    expect(root).not.toHaveAttribute('data-filled');
    expect(root).not.toHaveAttribute('data-dirty');

    await userEvent.type(input, 'a');
    await waitFor(() => expect(root).toHaveAttribute('data-filled'));
    expect(root).toHaveAttribute('data-dirty');

    input.blur();
    await waitFor(() => expect(root).toHaveAttribute('data-touched'));

    await userEvent.clear(input);
    await waitFor(() => expect(root).not.toHaveAttribute('data-filled'));
  });

  it('field.actions-ref: exposes validate imperatively', async () => {
    const actions = React.createRef<FieldActions>();
    render(
      <Field.Root name="email" actionsRef={actions} validate={requiredEmail}>
        <Field.Label>Email</Field.Label>
        <Field.Control type="email" />
        <Field.Error />
      </Field.Root>,
    );

    let valid: boolean | undefined;
    await act(async () => {
      valid = await actions.current?.validate();
    });
    expect(valid).toBe(false);
    expect(screen.getByRole('alert')).toHaveTextContent('Email is required.');
  });

  it('field.control-item-validity: renders control, item and matchable validity', () => {
    render(
      <Field.Root name="email" invalid>
        <Field.Label>Email</Field.Label>
        <Field.Control type="email" />
        <Field.Item>Choice</Field.Item>
        <Field.Validity match="invalid">Invalid helper</Field.Validity>
        <Field.Validity match="valid">Valid helper</Field.Validity>
      </Field.Root>,
    );

    const input = screen.getByLabelText('Email');
    expect(input.tagName).toBe('INPUT');
    expect(screen.getByText('Choice').closest('[data-kavo-field-item]')).not.toBeNull();
    expect(
      screen.getByText('Invalid helper').closest('[data-kavo-field-validity]'),
    ).not.toHaveAttribute('hidden');
    expect(screen.getByText('Valid helper').closest('[data-kavo-field-validity]')).toHaveAttribute(
      'hidden',
    );
  });

  it('field.error-match: match true shows a custom message on a valid field', () => {
    render(
      <Field.Root>
        <Field.Label>Email</Field.Label>
        <Field.Control type="email" />
        <Field.Error match>Always visible.</Field.Error>
      </Field.Root>,
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Always visible.');
  });
});

describe('Field inside Form', () => {
  it('form.field-registration: blocks submit, focuses the control and shows the error', async () => {
    const onFormSubmit = vi.fn<(values: FormValues) => void>();
    render(
      <FormRoot aria-label="Test form" onFormSubmit={onFormSubmit}>
        <EmailField mode="onSubmit" validate={requiredEmail} />
        <button type="submit">Submit</button>
      </FormRoot>,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => expect(screen.getByLabelText('Email')).toHaveFocus());
    expect(await screen.findByRole('alert')).toHaveTextContent('Email is required.');
    expect(onFormSubmit).not.toHaveBeenCalled();
  });

  it('form.field-registration: submits after the field becomes valid', async () => {
    const onFormSubmit = vi.fn<(values: FormValues) => void>();
    render(
      <FormRoot aria-label="Test form" onFormSubmit={onFormSubmit}>
        <EmailField mode="onSubmit" validate={requiredEmail} />
        <button type="submit">Submit</button>
      </FormRoot>,
    );

    await userEvent.type(screen.getByLabelText('Email'), 'dev@example.com');
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => expect(onFormSubmit).toHaveBeenCalledOnce());
    expect(onFormSubmit.mock.calls[0]?.[0]).toEqual({ email: 'dev@example.com' });
  });

  it('form.server-errors: displays server errors and clears them on input', async () => {
    const onClearErrors = vi.fn<(name?: string) => void>();
    render(
      <FormRoot
        aria-label="Test form"
        errors={{ email: 'Email already used.' }}
        onClearErrors={onClearErrors}
      >
        <EmailField mode="onSubmit" validate={requiredEmail} />
      </FormRoot>,
    );

    expect(await screen.findByRole('alert')).toHaveTextContent('Email already used.');

    await userEvent.type(screen.getByLabelText('Email'), 'a');
    await waitFor(() => expect(onClearErrors).toHaveBeenCalledWith('email'));
  });
});
