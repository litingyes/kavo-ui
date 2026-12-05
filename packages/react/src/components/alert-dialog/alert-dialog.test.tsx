import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { AlertDialog, type AlertDialogSize } from './alert-dialog';

function Fixture({ size }: { size?: AlertDialogSize }): React.ReactElement {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger>Delete</AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop />
        <AlertDialog.Content size={size}>
          <AlertDialog.Header>
            <AlertDialog.Title>Delete?</AlertDialog.Title>
          </AlertDialog.Header>
          <AlertDialog.Footer>
            <AlertDialog.Close>Cancel</AlertDialog.Close>
          </AlertDialog.Footer>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}

describe('UI AlertDialog', () => {
  it('alert-dialog.styles: reuses dialog classes and marks the alert content', async () => {
    render(<Fixture />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }));
    const dialog = screen.getByRole('alertdialog');
    expect(dialog).toHaveClass('kavo-dialog-content', 'kavo-alert-dialog-content');
  });

  it('alert-dialog.size: defaults to sm and honours explicit sizes', async () => {
    const { rerender } = render(<Fixture />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(screen.getByRole('alertdialog')).toHaveAttribute('data-size', 'sm');
    rerender(<Fixture size="lg" />);
    expect(screen.getByRole('alertdialog')).toHaveAttribute('data-size', 'lg');
  });

  it('alert-dialog.header-footer: renders the layout parts with dialog hooks', async () => {
    render(<Fixture />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }));
    const dialog = screen.getByRole('alertdialog');
    expect(dialog.querySelector('.kavo-dialog-header')).toHaveTextContent('Delete?');
    expect(dialog.querySelector('.kavo-dialog-footer')).toContainElement(
      screen.getByRole('button', { name: 'Cancel' }),
    );
  });
});
