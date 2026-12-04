import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';

beforeEach(() => {
  document.documentElement.dataset.kavoTheme = 'light';
});

describe('Members', () => {
  it('filters members by search', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('Search members'), 'Grace');

    expect(screen.getByText('Grace Hopper')).toBeInTheDocument();
    expect(screen.queryByText('Ada Lovelace')).not.toBeInTheDocument();
  });

  it('shows the empty state and clears the search', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('Search members'), 'zzz');
    expect(screen.getByText(/No members match/iu)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument();
  });

  it('paginates members', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument();
    expect(screen.queryByText('Radia Perlman')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Next page' }));

    expect(screen.getByText('Radia Perlman')).toBeInTheDocument();
    expect(screen.queryByText('Ada Lovelace')).not.toBeInTheDocument();
  });

  it('deletes a member after confirmation', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Actions for Ada Lovelace' }));
    await user.click(await screen.findByRole('menuitem', { name: 'Delete member' }));

    const dialog = await screen.findByRole('alertdialog');
    await user.click(within(dialog).getByRole('button', { name: 'Delete member' }));

    expect(screen.queryByText('Ada Lovelace')).not.toBeInTheDocument();
    expect(await screen.findByText('Member removed')).toBeInTheDocument();
  });
});

describe('Settings', () => {
  it('saves the profile form and shows a toast', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Settings' }));
    const name = screen.getByLabelText('Name');
    await user.clear(name);
    await user.type(name, 'Grace Hopper');
    await user.click(screen.getByRole('button', { name: 'Save settings' }));

    expect(await screen.findByText('Settings saved')).toBeInTheDocument();
  });

  it('toggles email notifications', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Settings' }));
    await user.click(screen.getByRole('tab', { name: 'Notifications' }));

    const toggle = screen.getByRole('switch', { name: 'Email notifications' });
    await user.click(toggle);

    expect(await screen.findByText('Notifications off')).toBeInTheDocument();
  });
});

describe('Theme', () => {
  it('switches the document theme attribute', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('switch', { name: 'Dark theme' }));

    expect(document.documentElement.dataset.kavoTheme).toBe('dark');
  });
});
