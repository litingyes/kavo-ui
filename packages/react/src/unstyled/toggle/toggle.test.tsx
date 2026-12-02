import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Toggle, ToggleGroup } from './toggle';

describe('Toggle', () => {
  it('toggle.state: toggles aria-pressed and data-state', async () => {
    render(<Toggle>Bold</Toggle>);
    const toggle = screen.getByRole('button', { name: 'Bold' });

    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(toggle).toHaveAttribute('data-state', 'pressed');
  });

  it('toggle.keyboard: Enter and Space activate the native button', async () => {
    render(<Toggle>Bold</Toggle>);
    const toggle = screen.getByRole('button', { name: 'Bold' });

    toggle.focus();
    await userEvent.keyboard('{Enter}');
    expect(toggle).toHaveAttribute('aria-pressed', 'true');

    await userEvent.keyboard(' ');
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
  });

  it('toggle.controlled: respects the pressed prop', () => {
    render(<Toggle pressed>Bold</Toggle>);
    expect(screen.getByRole('button', { name: 'Bold' })).toHaveAttribute('aria-pressed', 'true');
  });
});

function GroupFixture({
  multiple = false,
  onValueChange,
}: {
  multiple?: boolean;
  onValueChange?: (value: string | string[]) => void;
}): React.ReactElement {
  return (
    <ToggleGroup aria-label="Formatting" multiple={multiple} onValueChange={onValueChange}>
      <Toggle value="bold">Bold</Toggle>
      <Toggle value="italic">Italic</Toggle>
      <Toggle value="underline">Underline</Toggle>
    </ToggleGroup>
  );
}

describe('ToggleGroup', () => {
  it('toggle-group.single: selects one value at a time', async () => {
    const onValueChange = vi.fn<(value: string | string[]) => void>();
    render(<GroupFixture onValueChange={onValueChange} />);

    await userEvent.click(screen.getByRole('button', { name: 'Bold' }));
    expect(screen.getByRole('button', { name: 'Bold' })).toHaveAttribute('aria-pressed', 'true');
    expect(onValueChange).toHaveBeenCalledWith('bold');

    await userEvent.click(screen.getByRole('button', { name: 'Italic' }));
    expect(screen.getByRole('button', { name: 'Bold' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: 'Italic' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('toggle-group.multiple: toggles several values', async () => {
    render(<GroupFixture multiple />);
    const bold = screen.getByRole('button', { name: 'Bold' });
    const italic = screen.getByRole('button', { name: 'Italic' });

    await userEvent.click(bold);
    await userEvent.click(italic);
    expect(bold).toHaveAttribute('aria-pressed', 'true');
    expect(italic).toHaveAttribute('aria-pressed', 'true');

    await userEvent.click(bold);
    expect(bold).toHaveAttribute('aria-pressed', 'false');
    expect(italic).toHaveAttribute('aria-pressed', 'true');
  });

  it('toggle-group.roving: arrow keys move focus without changing selection', async () => {
    render(<GroupFixture />);
    const bold = screen.getByRole('button', { name: 'Bold' });
    const italic = screen.getByRole('button', { name: 'Italic' });

    await waitFor(() => expect(bold).toHaveAttribute('tabindex', '0'));
    bold.focus();
    await userEvent.keyboard('{ArrowRight}');

    expect(italic).toHaveFocus();
    expect(italic).toHaveAttribute('aria-pressed', 'false');
    expect(bold).toHaveAttribute('aria-pressed', 'false');
  });

  it('toggle-group.disabled: disables every toggle', () => {
    render(
      <ToggleGroup aria-label="Formatting" disabled>
        <Toggle value="bold">Bold</Toggle>
      </ToggleGroup>,
    );
    expect(screen.getByRole('button', { name: 'Bold' })).toBeDisabled();
  });
});
