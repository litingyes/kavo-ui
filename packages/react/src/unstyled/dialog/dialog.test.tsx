import {
  __resetLayerStackForTests,
  __resetPortalRootForTests,
  __resetScrollLockForTests,
} from '@kavo-ui/core';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Dialog } from './index';

interface BasicDialogProps {
  closeOnEscape?: boolean;
  closeOnOutsidePress?: boolean;
  role?: 'dialog' | 'alertdialog';
  withTitle?: boolean;
  withDescription?: boolean;
  ariaLabel?: string;
}

function BasicDialog({
  closeOnEscape = true,
  closeOnOutsidePress = true,
  role,
  withTitle = true,
  withDescription = true,
  ariaLabel,
}: BasicDialogProps): React.ReactElement {
  return (
    <Dialog.Root closeOnEscape={closeOnEscape} closeOnOutsidePress={closeOnOutsidePress}>
      <Dialog.Trigger>Open dialog</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop data-testid="backdrop" />
        <Dialog.Content role={role} aria-label={ariaLabel}>
          {withTitle ? (
            <div>
              <Dialog.Title>Delete project?</Dialog.Title>
            </div>
          ) : null}
          {withDescription ? (
            <Dialog.Description>This action cannot be undone.</Dialog.Description>
          ) : null}
          <Dialog.Close>Close</Dialog.Close>
          <button type="button">Inside action</button>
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

describe('Dialog', () => {
  it('dialog.portal keep-mount: keeps a closed portal mounted when requested', async () => {
    render(
      <Dialog.Root>
        <Dialog.Portal keepMounted>
          <div data-testid="kept">Kept content</div>
        </Dialog.Portal>
      </Dialog.Root>,
    );
    expect(await screen.findByTestId('kept')).toBeInTheDocument();
  });

  it('dialog.open dialog.accessible-name: opens from the trigger with the expected ARIA wiring', async () => {
    const user = userEvent.setup();
    render(<BasicDialog />);

    const trigger = screen.getByRole('button', { name: 'Open dialog' });
    await user.click(trigger);

    const dialog = await screen.findByRole('dialog');
    const title = screen.getByRole('heading', { name: 'Delete project?' });
    const description = screen.getByText('This action cannot be undone.');

    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(trigger).toHaveAttribute('aria-controls', dialog.id);
    expect(dialog.closest('[data-kavo-portal-root]')).not.toBeNull();

    await waitFor(() => {
      expect(dialog).toHaveAttribute('aria-labelledby', title.id);
      expect(dialog).toHaveAttribute('aria-describedby', description.id);
    });

    expect(screen.getByTestId('backdrop')).toHaveAttribute('aria-hidden', 'true');
  });

  it('dialog.focus-enters dialog.focus-restore: moves focus into the dialog and restores it on close', async () => {
    const user = userEvent.setup();
    render(<BasicDialog />);

    const trigger = screen.getByRole('button', { name: 'Open dialog' });
    await user.click(trigger);

    const close = screen.getByRole('button', { name: 'Close' });
    await waitFor(() => expect(close).toHaveFocus());

    await user.click(close);
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it('dialog.focus-trap: keeps Tab inside the dialog', async () => {
    const user = userEvent.setup();
    render(<BasicDialog />);

    await user.click(screen.getByRole('button', { name: 'Open dialog' }));
    const close = screen.getByRole('button', { name: 'Close' });
    const inside = screen.getByRole('button', { name: 'Inside action' });
    await waitFor(() => expect(close).toHaveFocus());

    await user.tab();
    expect(inside).toHaveFocus();

    await user.tab();
    expect(close).toHaveFocus();

    await user.tab({ shift: true });
    expect(inside).toHaveFocus();
  });

  it('dialog.background-inert: marks background content inert while open', async () => {
    const user = userEvent.setup();
    const background = document.createElement('div');
    background.id = 'background-content';
    background.innerHTML = '<button type="button">Background action</button>';
    document.body.append(background);

    render(<BasicDialog />);
    await user.click(screen.getByRole('button', { name: 'Open dialog' }));
    await screen.findByRole('dialog');

    expect(background).toHaveAttribute('inert');

    await user.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await waitFor(() => expect(background).not.toHaveAttribute('inert'));
  });

  it('dialog.escape-to-close dialog.outside-press: closes on Escape and outside pointer down', async () => {
    const user = userEvent.setup();
    render(<BasicDialog />);

    await user.click(screen.getByRole('button', { name: 'Open dialog' }));
    await screen.findByRole('dialog');
    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

    await user.click(screen.getByRole('button', { name: 'Open dialog' }));
    await screen.findByRole('dialog');
    fireEvent.pointerDown(document.body);
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('dialog.outside-press: honors closeOnEscape and closeOnOutsidePress', async () => {
    const user = userEvent.setup();
    render(<BasicDialog closeOnEscape={false} closeOnOutsidePress={false} />);

    await user.click(screen.getByRole('button', { name: 'Open dialog' }));
    const dialog = await screen.findByRole('dialog');

    fireEvent.keyDown(document, { key: 'Escape' });
    fireEvent.pointerDown(document.body);

    expect(dialog).toBeInTheDocument();
    expect(screen.getByRole('dialog')).toBe(dialog);
  });

  it('dialog.alertdialog: supports the alertdialog role', async () => {
    const user = userEvent.setup();
    render(<BasicDialog role="alertdialog" />);

    await user.click(screen.getByRole('button', { name: 'Open dialog' }));
    expect(await screen.findByRole('alertdialog')).toBeInTheDocument();
  });

  it('dialog.scroll-lock: locks and restores document scroll', async () => {
    const user = userEvent.setup();
    render(<BasicDialog />);

    await user.click(screen.getByRole('button', { name: 'Open dialog' }));
    await screen.findByRole('dialog');
    expect(document.documentElement.style.overflow).toBe('hidden');

    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(document.documentElement.style.overflow).toBe('');
  });

  it('dialog.nested-layers: supports nested dialogs and dismisses only the top layer', async () => {
    const user = userEvent.setup();

    render(
      <Dialog.Root>
        <Dialog.Trigger>Open outer</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Backdrop />
          <Dialog.Content>
            <Dialog.Title>Outer dialog</Dialog.Title>
            <Dialog.Close>Close outer</Dialog.Close>
            <Dialog.Root>
              <Dialog.Trigger>Open inner</Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Backdrop />
                <Dialog.Content>
                  <Dialog.Title>Inner dialog</Dialog.Title>
                  <Dialog.Close>Close inner</Dialog.Close>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>,
    );

    await user.click(screen.getByRole('button', { name: 'Open outer' }));
    expect(await screen.findByRole('dialog', { name: 'Outer dialog' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Open inner' }));
    expect(await screen.findByRole('dialog', { name: 'Inner dialog' })).toBeInTheDocument();
    expect(screen.getAllByRole('dialog')).toHaveLength(2);

    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: 'Inner dialog' })).not.toBeInTheDocument(),
    );
    expect(screen.getByRole('dialog', { name: 'Outer dialog' })).toBeInTheDocument();
    await waitFor(() => expect(screen.getByRole('button', { name: 'Open inner' })).toHaveFocus());
  });

  it('dialog.controlled: supports controlled open state', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn<(open: boolean) => void>();

    function Controlled(): React.ReactElement {
      const [open, setOpen] = React.useState(false);
      return (
        <Dialog.Root
          open={open}
          onOpenChange={(next) => {
            onOpenChange(next);
            setOpen(next);
          }}
        >
          <Dialog.Trigger>Open controlled</Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Content>
              <Dialog.Title>Controlled dialog</Dialog.Title>
              <Dialog.Close>Close controlled</Dialog.Close>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      );
    }

    render(<Controlled />);
    await user.click(screen.getByRole('button', { name: 'Open controlled' }));
    expect(await screen.findByRole('dialog', { name: 'Controlled dialog' })).toBeInTheDocument();
    expect(onOpenChange).toHaveBeenCalledWith(true);

    await user.click(screen.getByRole('button', { name: 'Close controlled' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('dialog.accessible-name: warns when the dialog has no accessible name', async () => {
    const user = userEvent.setup();
    // Observation-only spy: keep the real console.warn so the test sees the
    // warning the component actually emits.
    const warn = vi.spyOn(console, 'warn');

    render(<BasicDialog withTitle={false} withDescription={false} />);
    await user.click(screen.getByRole('button', { name: 'Open dialog' }));
    await screen.findByRole('dialog');

    await waitFor(() =>
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('accessible name')),
    );

    warn.mockRestore();
  });
});
