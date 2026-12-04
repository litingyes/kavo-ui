import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../../src/App';

function rowFor(name: string): HTMLElement {
  const row = screen.getByText(name).closest('tr');
  if (!row) throw new Error(`No table row for ${name}.`);
  return row;
}

describe('T4 invite member', () => {
  it('validates, adds the member and restores focus', async () => {
    const user = userEvent.setup();
    render(<App />);

    const invite = screen.getByRole('button', { name: 'Invite member' });
    await user.click(invite);

    const dialog = await screen.findByRole('dialog', { name: 'Invite member' });
    await user.click(within(dialog).getByRole('button', { name: 'Send invite' }));

    expect(await within(dialog).findByText('Name is required')).toBeInTheDocument();
    expect(await within(dialog).findByText('Enter a valid email.')).toBeInTheDocument();

    await user.type(within(dialog).getByLabelText('Name'), 'Mary Jackson');
    await user.type(within(dialog).getByLabelText('Email'), 'mary@example.com');
    await user.click(within(dialog).getByRole('combobox', { name: 'Role' }));
    await user.click(await screen.findByRole('option', { name: 'Admin' }));
    await user.click(within(dialog).getByRole('button', { name: 'Send invite' }));

    expect(await screen.findByText('Invitation sent to mary@example.com')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    expect(within(rowFor('Mary Jackson')).getByText('Invited')).toBeInTheDocument();

    await waitFor(() => {
      expect(invite).toHaveFocus();
    });
  });
});
