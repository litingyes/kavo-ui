import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { AlertDialog } from './alert-dialog';

describe('UI AlertDialog', () => {
  it('alert-dialog.styles: reuses dialog classes and marks the alert content', async () => {
    render(
      <AlertDialog.Root>
        <AlertDialog.Trigger>Delete</AlertDialog.Trigger>
        <AlertDialog.Portal>
          <AlertDialog.Backdrop />
          <AlertDialog.Content>
            <AlertDialog.Title>Delete?</AlertDialog.Title>
            <AlertDialog.Close>Cancel</AlertDialog.Close>
          </AlertDialog.Content>
        </AlertDialog.Portal>
      </AlertDialog.Root>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }));
    const dialog = screen.getByRole('alertdialog');
    expect(dialog).toHaveClass('kavo-dialog-content', 'kavo-alert-dialog-content');
  });
});
