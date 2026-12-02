import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Drawer } from './drawer';

function Fixture({ side = 'right' }: { side?: 'left' | 'right' | 'top' | 'bottom' }) {
  return (
    <Drawer.Root side={side}>
      <Drawer.Trigger>Open drawer</Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop />
        <Drawer.Viewport>
          <Drawer.Content>
            <Drawer.Handle />
            <Drawer.Title>Settings</Drawer.Title>
            <Drawer.Description>Adjust your workspace.</Drawer.Description>
            <Drawer.Close>Close</Drawer.Close>
          </Drawer.Content>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

describe('Drawer', () => {
  it('drawer.content: opens a dialog with its side data', async () => {
    render(<Fixture side="right" />);
    await userEvent.click(screen.getByRole('button', { name: 'Open drawer' }));
    const dialog = await screen.findByRole('dialog', { name: 'Settings' });
    expect(dialog).toBeVisible();
    expect(dialog).toHaveAttribute('data-side', 'right');
    expect(dialog).toHaveAttribute('data-kavo-drawer-content');
    expect(dialog).toHaveAccessibleDescription('Adjust your workspace.');
  });

  it('drawer.side: supports the left side', async () => {
    render(<Fixture side="left" />);
    await userEvent.click(screen.getByRole('button', { name: 'Open drawer' }));
    expect(await screen.findByRole('dialog')).toHaveAttribute('data-side', 'left');
  });

  it('drawer.close: Escape and Close dismiss', async () => {
    render(<Fixture />);
    const trigger = screen.getByRole('button', { name: 'Open drawer' });
    await userEvent.click(trigger);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

    await userEvent.click(trigger);
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('drawer.handle: is decorative', async () => {
    render(<Fixture />);
    await userEvent.click(screen.getByRole('button', { name: 'Open drawer' }));
    expect(document.querySelector('[data-kavo-drawer-handle]')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });
});
