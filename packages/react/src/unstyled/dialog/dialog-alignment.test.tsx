import {
  __resetLayerStackForTests,
  __resetPortalRootForTests,
  __resetScrollLockForTests,
} from '@kavo-ui/core';
import { act, cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Dialog } from './index';
import type { DialogActions } from './dialog';

afterEach(() => {
  cleanup();
  __resetLayerStackForTests();
  __resetScrollLockForTests();
  __resetPortalRootForTests();
  document.body.innerHTML = '';
});

describe('Dialog alignment', () => {
  it('dialog.actions-ref: opens and closes imperatively', async () => {
    const actionsRef = React.createRef<DialogActions>();
    render(
      <Dialog.Root actionsRef={actionsRef}>
        <Dialog.Portal>
          <Dialog.Content aria-label="Actions dialog">
            <Dialog.Close>Close</Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>,
    );

    act(() => actionsRef.current?.open());
    expect(await screen.findByRole('dialog', { name: 'Actions dialog' })).toBeVisible();

    act(() => actionsRef.current?.close());
    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: 'Actions dialog' })).not.toBeInTheDocument(),
    );
  });

  it('dialog.open-change-complete: reports both ends of the transition', async () => {
    const onOpenChangeComplete = vi.fn<(open: boolean) => void>();
    const user = userEvent.setup();
    render(
      <Dialog.Root onOpenChangeComplete={onOpenChangeComplete}>
        <Dialog.Trigger>Open dialog</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Content aria-label="Complete dialog">
            <Dialog.Close>Close</Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>,
    );

    await user.click(screen.getByRole('button', { name: 'Open dialog' }));
    await waitFor(() => expect(onOpenChangeComplete).toHaveBeenCalledWith(true));

    await user.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(onOpenChangeComplete).toHaveBeenCalledWith(false));
  });

  it('dialog.final-focus: restores focus to the finalFocusRef target', async () => {
    const finalFocusRef = React.createRef<HTMLButtonElement>();
    const user = userEvent.setup();
    render(
      <>
        <Dialog.Root>
          <Dialog.Trigger>Open dialog</Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Content aria-label="Focus dialog" finalFocusRef={finalFocusRef}>
              <Dialog.Close>Close</Dialog.Close>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
        <button ref={finalFocusRef} type="button">
          After dialog
        </button>
      </>,
    );

    await user.click(screen.getByRole('button', { name: 'Open dialog' }));
    await user.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(screen.getByRole('button', { name: 'After dialog' })).toHaveFocus());
  });

  it('dialog.viewport: keeps the content inside the viewport part', async () => {
    const user = userEvent.setup();
    render(
      <Dialog.Root>
        <Dialog.Trigger>Open dialog</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Backdrop />
          <Dialog.Viewport data-testid="viewport">
            <Dialog.Content aria-label="Viewport dialog">
              <Dialog.Close>Close</Dialog.Close>
            </Dialog.Content>
          </Dialog.Viewport>
        </Dialog.Portal>
      </Dialog.Root>,
    );

    await user.click(screen.getByRole('button', { name: 'Open dialog' }));
    const viewport = screen.getByTestId('viewport');
    expect(viewport).toHaveAttribute('data-kavo-dialog-viewport');
    expect(viewport).toContainElement(screen.getByRole('dialog'));
  });

  it('dialog.trigger-id: applies an explicit trigger id', () => {
    render(
      <Dialog.Root triggerId="detached-trigger">
        <Dialog.Trigger>Open dialog</Dialog.Trigger>
      </Dialog.Root>,
    );
    expect(screen.getByRole('button', { name: 'Open dialog' })).toHaveAttribute(
      'id',
      'detached-trigger',
    );
  });
});
