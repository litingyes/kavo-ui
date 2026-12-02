import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NumberField } from './number-field';

describe('UI NumberField', () => {
  it('number-field.styles: applies root, group, input and button classes', () => {
    render(
      <NumberField.Root defaultValue={5}>
        <NumberField.Group>
          <NumberField.Decrement>−</NumberField.Decrement>
          <NumberField.Input aria-label="Quantity" />
          <NumberField.Increment>+</NumberField.Increment>
        </NumberField.Group>
      </NumberField.Root>,
    );
    expect(screen.getByRole('spinbutton').closest('[data-kavo-number-field]')).toHaveClass(
      'kavo-number-field',
    );
    expect(screen.getByRole('spinbutton').parentElement).toHaveClass('kavo-number-field-group');
    expect(screen.getByRole('button', { name: 'Increase' })).toHaveClass(
      'kavo-number-field-button',
    );
  });
});
