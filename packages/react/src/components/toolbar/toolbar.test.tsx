import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Toolbar } from './toolbar';

describe('UI Toolbar', () => {
  it('toolbar.styles: applies the root and item classes', () => {
    render(
      <Toolbar.Root>
        <Toolbar.Button>Undo</Toolbar.Button>
        <Toolbar.Separator />
      </Toolbar.Root>,
    );
    expect(screen.getByRole('toolbar')).toHaveClass('kavo-toolbar');
    expect(screen.getByRole('button', { name: 'Undo' })).toHaveClass('kavo-toolbar-button');
    expect(screen.getByRole('separator')).toHaveClass('kavo-toolbar-separator');
  });
});
