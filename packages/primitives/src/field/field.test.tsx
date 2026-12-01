import { render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { Field } from './index';
import { Input } from '../input';

interface FormProps {
  invalid?: boolean;
  disabled?: boolean;
  required?: boolean;
  readOnly?: boolean;
  controlId?: string;
}

function Form({
  invalid = false,
  disabled = false,
  required = false,
  readOnly = false,
  controlId,
}: FormProps): React.ReactElement {
  return (
    <Field.Root
      invalid={invalid}
      disabled={disabled}
      required={required}
      readOnly={readOnly}
      controlId={controlId}
    >
      <Field.Label>Email</Field.Label>
      <Input type="email" />
      <Field.Description>We never share it.</Field.Description>
      <Field.Error>Enter a valid email.</Field.Error>
    </Field.Root>
  );
}

describe('Field and Input', () => {
  it('field.label-association input.label-association: associates the label with the input', () => {
    render(<Form />);
    const input = screen.getByLabelText('Email');
    const label = screen.getByText('Email');
    expect(input).toBeInstanceOf(HTMLInputElement);
    expect(label).toHaveAttribute('for', input.id);
  });

  it('field.description-error-association input.description-error-association: wires description and error into aria-describedby', async () => {
    render(<Form invalid />);
    const input = screen.getByLabelText('Email');
    const description = screen.getByText('We never share it.');
    const error = await screen.findByRole('alert');

    await waitFor(() => {
      expect(input.getAttribute('aria-describedby')).toContain(description.id);
      expect(input.getAttribute('aria-describedby')).toContain(error.id);
    });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(error).toHaveTextContent('Enter a valid email.');
  });

  it('field.invalid-state input.invalid-state: omits the error and aria-invalid when valid', () => {
    render(<Form />);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Email')).not.toHaveAttribute('aria-invalid');
  });

  it('field.required-state field.disabled-readonly input.required-state input.disabled-readonly: passes required, disabled and readOnly to the input', () => {
    render(<Form required disabled readOnly />);
    const input = screen.getByLabelText('Email');
    expect(input).toBeRequired();
    expect(input).toBeDisabled();
    expect(input).toHaveAttribute('readonly');
    expect(screen.getByText('Email')).toHaveAttribute('data-required');
  });

  it('field.control-id: uses controlId to override the generated input id', () => {
    render(<Form controlId="email-address" />);
    expect(screen.getByLabelText('Email')).toHaveAttribute('id', 'email-address');
  });

  it('input.standalone: supports a standalone input with an aria-label', () => {
    render(<Input aria-label="Search" />);
    expect(screen.getByRole('textbox', { name: 'Search' })).toBeInTheDocument();
  });

  it('input.controlled: supports controlled input values', () => {
    function Controlled(): React.ReactElement {
      const [value, setValue] = React.useState('hello');
      return (
        <Input aria-label="Name" value={value} onChange={(event) => setValue(event.target.value)} />
      );
    }

    render(<Controlled />);
    expect(screen.getByRole('textbox', { name: 'Name' })).toHaveValue('hello');
  });
});
