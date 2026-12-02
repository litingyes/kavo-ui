import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { AlertDialog } from './alert-dialog';

function Fixture(): React.ReactElement {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger>Delete project</AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop />
        <AlertDialog.Content>
          <AlertDialog.Title>Delete project?</AlertDialog.Title>
          <AlertDialog.Description>
            This permanently removes every file in the project.
          </AlertDialog.Description>
          <AlertDialog.Close>Cancel</AlertDialog.Close>
          <button type="button">Delete</button>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}

describe('AlertDialog', () => {
  it('alert-dialog.role: exposes an alertdialog named by its title', async () => {
    render(<Fixture />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete project' }));

    const dialog = screen.getByRole('alertdialog');
    expect(dialog).toHaveAccessibleName('Delete project?');
    expect(dialog).toHaveAccessibleDescription(
      'This permanently removes every file in the project.',
    );
    expect(dialog).toHaveAttribute('data-kavo-alert-dialog-content');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
  });

  it('alert-dialog.close: closes from an explicit action and Escape', async () => {
    render(<Fixture />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete project' }));
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());

    await userEvent.click(screen.getByRole('button', { name: 'Delete project' }));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());
  });

  it('alert-dialog.outside-press: does not dismiss on outside pointer input', async () => {
    render(<Fixture />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete project' }));
    await userEvent.click(document.body);
    expect(screen.getByRole('alertdialog')).toBeInTheDocument();
  });
});
