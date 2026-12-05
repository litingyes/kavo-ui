import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { FormRoot } from './form';
import { useRequiredFormContext, type FormValues } from './context';

interface TestFieldProps {
  name: string;
  valid?: boolean;
  onValidate?: () => void;
}

function TestField({ name, valid = true, onValidate }: TestFieldProps): React.ReactElement {
  const form = useRequiredFormContext('TestField');
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(
    () =>
      form.registerField({
        name,
        validate: () => {
          onValidate?.();
          return Promise.resolve(valid);
        },
        focus: () => inputRef.current?.focus(),
      }),
    [form, name, valid, onValidate],
  );

  return <input ref={inputRef} name={name} defaultValue="value" aria-label={name} />;
}

function createDeferred(): { promise: Promise<void>; resolve: () => void } {
  let resolve!: () => void;
  const promise = new Promise<void>((done) => {
    resolve = done;
  });
  return { promise, resolve: () => resolve() };
}

function ClearButton(): React.ReactElement {
  const form = useRequiredFormContext('ClearButton');
  return (
    <button type="button" onClick={() => form.clearErrors('email')}>
      Clear
    </button>
  );
}

describe('Form', () => {
  it('form.submit-values: validates and submits FormData values', async () => {
    const onFormSubmit = vi.fn<(values: FormValues) => void>();
    render(
      <FormRoot aria-label="Test form" onFormSubmit={onFormSubmit}>
        <TestField name="email" />
        <button type="submit">Submit</button>
      </FormRoot>,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => expect(onFormSubmit).toHaveBeenCalledOnce());
    expect(onFormSubmit.mock.calls[0]?.[0]).toEqual({ email: 'value' });
  });

  it('form.invalid-submit: blocks submit and focuses the first invalid field', async () => {
    const onFormSubmit = vi.fn<(values: FormValues) => void>();
    render(
      <FormRoot aria-label="Test form" onFormSubmit={onFormSubmit}>
        <TestField name="email" valid={false} />
        <button type="submit">Submit</button>
      </FormRoot>,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => expect(screen.getByLabelText('email')).toHaveFocus());
    expect(onFormSubmit).not.toHaveBeenCalled();
  });

  it('form.submitting: exposes data-submitting while the handler is pending', async () => {
    const deferred = createDeferred();
    render(
      <FormRoot aria-label="Test form" onFormSubmit={() => deferred.promise}>
        <TestField name="email" />
        <button type="submit">Submit</button>
      </FormRoot>,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Submit' }));
    await waitFor(() => expect(screen.getByRole('form')).toHaveAttribute('data-submitting'));

    deferred.resolve();
    await waitFor(() => expect(screen.getByRole('form')).not.toHaveAttribute('data-submitting'));
  });

  it('form.no-validate: disables native constraint validation for custom submits', () => {
    const { rerender } = render(
      <FormRoot aria-label="Native form">
        <input name="email" type="email" required />
      </FormRoot>,
    );

    expect(screen.getByRole('form')).not.toHaveAttribute('novalidate');

    rerender(
      <FormRoot aria-label="Native form" onFormSubmit={() => {}}>
        <input name="email" type="email" required />
      </FormRoot>,
    );
    expect(screen.getByRole('form')).toHaveAttribute('novalidate');

    rerender(
      <FormRoot aria-label="Native form" onFormSubmit={() => {}} noValidate={false}>
        <input name="email" type="email" required />
      </FormRoot>,
    );
    expect(screen.getByRole('form')).not.toHaveAttribute('novalidate');
  });

  it('form.server-errors: marks the form invalid and forwards clearErrors', async () => {
    const onClearErrors = vi.fn<(name?: string) => void>();

    render(
      <FormRoot
        aria-label="Test form"
        errors={{ email: 'Already used' }}
        onClearErrors={onClearErrors}
      >
        <TestField name="email" />
        <ClearButton />
      </FormRoot>,
    );

    expect(screen.getByRole('form')).toHaveAttribute('data-invalid');
    expect(screen.getByRole('form')).toHaveAttribute('data-kavo-form');

    await userEvent.click(screen.getByRole('button', { name: 'Clear' }));
    expect(onClearErrors).toHaveBeenCalledWith('email');
  });
});
