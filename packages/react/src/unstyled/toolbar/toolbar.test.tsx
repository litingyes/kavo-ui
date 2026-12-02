import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Toolbar } from './toolbar';

function Fixture({
  disabled = false,
  vertical = false,
}: {
  disabled?: boolean;
  vertical?: boolean;
}) {
  return (
    <Toolbar.Root disabled={disabled} orientation={vertical ? 'vertical' : 'horizontal'}>
      <Toolbar.Button>Undo</Toolbar.Button>
      <Toolbar.Button pressed>Bold</Toolbar.Button>
      <Toolbar.Button>Italic</Toolbar.Button>
      <Toolbar.Separator />
      <Toolbar.Input aria-label="Search" defaultValue="" />
    </Toolbar.Root>
  );
}

describe('Toolbar', () => {
  it('toolbar.aria: exposes the toolbar role and controls', () => {
    render(<Fixture />);
    const toolbar = screen.getByRole('toolbar');
    expect(toolbar).toBeVisible();
    expect(toolbar).toHaveAttribute('data-orientation', 'horizontal');
    expect(screen.getByRole('button', { name: 'Bold' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'vertical');
  });

  it('toolbar.keyboard: arrow keys move focus between items', async () => {
    render(<Fixture />);
    const undo = screen.getByRole('button', { name: 'Undo' });
    const bold = screen.getByRole('button', { name: 'Bold' });

    undo.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(bold).toHaveFocus();
    await userEvent.keyboard('{End}');
    expect(screen.getByRole('button', { name: 'Italic' })).toHaveFocus();
  });

  it('toolbar.vertical: uses up and down arrows', async () => {
    render(<Fixture vertical />);
    const undo = screen.getByRole('button', { name: 'Undo' });
    const bold = screen.getByRole('button', { name: 'Bold' });

    expect(screen.getByRole('toolbar')).toHaveAttribute('aria-orientation', 'vertical');
    undo.focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(bold).toHaveFocus();
  });

  it('toolbar.input: keeps arrow keys inside the text field', async () => {
    render(<Fixture />);
    const input = screen.getByRole('textbox', { name: 'Search' });
    input.focus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(input).toHaveFocus();
  });

  it('toolbar.disabled: disables buttons and input', () => {
    render(<Fixture disabled />);
    expect(screen.getByRole('button', { name: 'Undo' })).toBeDisabled();
    expect(screen.getByRole('textbox', { name: 'Search' })).toBeDisabled();
  });
});
