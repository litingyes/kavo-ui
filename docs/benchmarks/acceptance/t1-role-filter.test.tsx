import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../../src/App';

type User = ReturnType<typeof userEvent.setup>;

async function chooseRole(user: User, label: string): Promise<void> {
  await user.click(screen.getByRole('combobox', { name: 'Role' }));
  await user.click(await screen.findByRole('option', { name: label }));
}

describe('T1 role filter', () => {
  it('combines the role filter with search', async () => {
    const user = userEvent.setup();
    render(<App />);

    await chooseRole(user, 'Admin');
    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument();
    expect(screen.queryByText('Alan Turing')).not.toBeInTheDocument();

    await user.type(screen.getByLabelText('Search members'), 'Grace');
    expect(screen.getByText('Grace Hopper')).toBeInTheDocument();
    expect(screen.queryByText('Ada Lovelace')).not.toBeInTheDocument();
  });

  it('resets pagination when the role changes', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Next page' }));
    expect(screen.getByText('Radia Perlman')).toBeInTheDocument();

    await chooseRole(user, 'Admin');
    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument();
    expect(screen.queryByText('Radia Perlman')).not.toBeInTheDocument();
  });

  it('clears both filters from the empty state', async () => {
    const user = userEvent.setup();
    render(<App />);

    await chooseRole(user, 'Admin');
    await user.type(screen.getByLabelText('Search members'), 'zzz');
    expect(screen.getByText(/No members match/iu)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(screen.getByLabelText('Search members')).toHaveValue('');
    expect(screen.getByText('Alan Turing')).toBeInTheDocument();
  });
});
