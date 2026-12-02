import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Toast } from './toast';

describe('UI Toast', () => {
  it('toast.styles: applies root and viewport classes', () => {
    render(
      <Toast.Provider>
        <Toast.Viewport />
        <Toast.Root>
          <Toast.Title>Saved</Toast.Title>
        </Toast.Root>
      </Toast.Provider>,
    );
    expect(screen.getByRole('status')).toHaveClass('kavo-toast');
    expect(document.querySelector('[data-kavo-toast-viewport]')).toHaveClass('kavo-toast-viewport');
  });
});
