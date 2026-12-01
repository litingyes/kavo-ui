import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Field } from './field';
import { Input } from '../input';

describe('UI Field and Input', () => {
  it('field.styles input.styles field.required-indicator-hidden: applies the field, label and control classes', () => {
    render(
      <Field.Root required>
        <Field.Label>Email</Field.Label>
        <Input />
      </Field.Root>,
    );

    const input = screen.getByLabelText(/Email/u);
    const label = screen.getByText('Email').closest('label');
    expect(input).toHaveClass('kavo-input');
    expect(input).toHaveAttribute('data-size', 'md');
    expect(input).toHaveAccessibleName('Email');
    expect(label).toHaveClass('kavo-field-label');
    expect(within(label as HTMLElement).getByText('*')).toHaveAttribute('aria-hidden', 'true');
  });

  it('field.description-error-association: renders description and error classes', async () => {
    render(
      <Field.Root invalid>
        <Field.Label>Email</Field.Label>
        <Input />
        <Field.Description>We never share it.</Field.Description>
        <Field.Error>Enter a valid email.</Field.Error>
      </Field.Root>,
    );

    expect(screen.getByText('We never share it.')).toHaveClass('kavo-field-description');
    expect(await screen.findByRole('alert')).toHaveClass('kavo-field-error');
  });

  it('input.sizes: passes input size through', () => {
    render(<Input aria-label="Search" size="sm" />);
    const input = screen.getByRole('textbox', { name: 'Search' });
    expect(input).toHaveAttribute('data-size', 'sm');
    expect(input).toHaveClass('kavo-input');
  });
});
