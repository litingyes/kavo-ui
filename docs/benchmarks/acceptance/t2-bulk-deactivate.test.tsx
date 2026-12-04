import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../../src/App';

function rowFor(name: string): HTMLElement {
  const cell = screen.getByText(name);
  const row = cell.closest('tr');
  if (!row) throw new Error(`No table row for ${name}.`);
  return row;
}

describe('T2 bulk deactivate', () => {
  it('deactivates the current page after confirmation', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('checkbox', { name: 'Select all members on this page' }));
    const action = screen.getByRole('button', { name: 'Deactivate selected' });
    expect(action).toBeEnabled();

    await user.click(action);
    const dialog = await screen.findByRole('alertdialog');
    expect(within(dialog).getByText('Deactivate members?')).toBeInTheDocument();

    await user.click(within(dialog).getByRole('button', { name: 'Deactivate' }));

    expect(await screen.findByText(/10 members deactivated/iu)).toBeInTheDocument();
    expect(within(rowFor('Ada Lovelace')).getByText('Inactive')).toBeInTheDocument();
    expect(
      screen.getByRole('checkbox', { name: 'Select all members on this page' }),
    ).not.toBeChecked();
    expect(screen.getByRole('button', { name: 'Deactivate selected' })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Next page' }));
    expect(within(rowFor('Radia Perlman')).getByText('Active')).toBeInTheDocument();
  });

  it('cancelling leaves the members unchanged', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('checkbox', { name: 'Select all members on this page' }));
    await user.click(screen.getByRole('button', { name: 'Deactivate selected' }));

    const dialog = await screen.findByRole('alertdialog');
    await user.click(within(dialog).getByRole('button', { name: 'Cancel' }));

    await waitFor(() => {
      expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    });
    expect(within(rowFor('Ada Lovelace')).getByText('Active')).toBeInTheDocument();
  });
});
