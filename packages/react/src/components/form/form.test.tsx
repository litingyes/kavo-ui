import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Form } from './form';
import { Field } from '../field';
import { Input } from '../input';

describe('UI Form', () => {
  it('form.styles: applies the class and data attributes', () => {
    render(
      <Form aria-label="Profile" errors={{ name: 'Required' }}>
        <Field.Root name="name">
          <Field.Label>Name</Field.Label>
          <Input />
          <Field.Error />
        </Field.Root>
      </Form>,
    );

    const form = screen.getByRole('form', { name: 'Profile' });
    expect(form).toHaveClass('kavo-form');
    expect(form).toHaveAttribute('data-kavo-form');
    expect(form).toHaveAttribute('data-invalid');
  });
});
