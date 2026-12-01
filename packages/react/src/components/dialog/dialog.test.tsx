import {
  __resetLayerStackForTests,
  __resetPortalRootForTests,
  __resetScrollLockForTests,
} from '@kavo-ui/core';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type * as React from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { Dialog } from './dialog';

function Fixture({ role }: { role?: 'dialog' | 'alertdialog' }): React.ReactElement {
  return (
    <Dialog.Root>
      <Dialog.Trigger>Open dialog</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Content role={role} size="lg">
          <Dialog.Header>
            <Dialog.Title>Delete project?</Dialog.Title>
            <Dialog.Description>This action cannot be undone.</Dialog.Description>
          </Dialog.Header>
          <Dialog.Footer>
            <Dialog.Close>Cancel</Dialog.Close>
            <Dialog.Close variant="destructive">Delete</Dialog.Close>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

afterEach(() => {
  cleanup();
  __resetLayerStackForTests();
  __resetScrollLockForTests();
  __resetPortalRootForTests();
  document.body.innerHTML = '';
});

describe('UI Dialog', () => {
  it('dialog.styles: applies button, backdrop, content and layout classes', async () => {
    const user = userEvent.setup();
    render(<Fixture />);

    const trigger = screen.getByRole('button', { name: 'Open dialog' });
    expect(trigger).toHaveClass('kavo-button', 'kavo-dialog-trigger');
    expect(trigger).toHaveAttribute('data-variant', 'secondary');

    await user.click(trigger);
    const dialog = await screen.findByRole('dialog');

    expect(dialog).toHaveClass('kavo-dialog-content');
    expect(dialog).toHaveAttribute('data-size', 'lg');
    expect(document.querySelector('.kavo-dialog-backdrop')).not.toBeNull();

    expect(dialog.querySelector('.kavo-dialog-header')).not.toBeNull();
    expect(dialog.querySelector('.kavo-dialog-footer')).not.toBeNull();
    expect(screen.getByRole('heading', { name: 'Delete project?' })).toHaveClass(
      'kavo-dialog-title',
    );
    expect(screen.getByText('This action cannot be undone.')).toHaveClass(
      'kavo-dialog-description',
    );

    const cancel = screen.getByRole('button', { name: 'Cancel' });
    const remove = screen.getByRole('button', { name: 'Delete' });
    expect(cancel).toHaveClass('kavo-button', 'kavo-dialog-close');
    expect(cancel).toHaveAttribute('data-variant', 'ghost');
    expect(remove).toHaveAttribute('data-variant', 'destructive');
  });

  it('dialog.alertdialog: renders the alertdialog role', async () => {
    const user = userEvent.setup();
    render(<Fixture role="alertdialog" />);
    await user.click(screen.getByRole('button', { name: 'Open dialog' }));
    expect(await screen.findByRole('alertdialog')).toHaveClass('kavo-dialog-content');
  });
});
