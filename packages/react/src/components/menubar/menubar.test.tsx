import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Menubar } from './menubar';

describe('UI Menubar', () => {
  it('menubar.styles: applies the menubar class', () => {
    render(<Menubar.Root aria-label="Main menu" />);
    expect(screen.getByRole('menubar')).toHaveClass('kavo-menubar');
  });
});
