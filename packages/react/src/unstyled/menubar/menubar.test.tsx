import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Menubar } from './menubar';

function Fixture(): React.ReactElement {
  return (
    <Menubar.Root>
      <Menubar.Menu>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Portal>
          <Menubar.Positioner>
            <Menubar.Popup>
              <Menubar.Item>New</Menubar.Item>
            </Menubar.Popup>
          </Menubar.Positioner>
        </Menubar.Portal>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>Edit</Menubar.Trigger>
        <Menubar.Portal>
          <Menubar.Positioner>
            <Menubar.Popup>
              <Menubar.Item>Undo</Menubar.Item>
            </Menubar.Popup>
          </Menubar.Positioner>
        </Menubar.Portal>
      </Menubar.Menu>
    </Menubar.Root>
  );
}

function SubmenuFixture(): React.ReactElement {
  return (
    <Menubar.Root aria-label="Main menu">
      <Menubar.Menu>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Portal>
          <Menubar.Positioner>
            <Menubar.Popup>
              <Menubar.Item>New</Menubar.Item>
              <Menubar.SubmenuRoot>
                <Menubar.SubmenuTrigger>Share</Menubar.SubmenuTrigger>
                <Menubar.Portal>
                  <Menubar.Positioner>
                    <Menubar.Popup>
                      <Menubar.Item>Copy link</Menubar.Item>
                    </Menubar.Popup>
                  </Menubar.Positioner>
                </Menubar.Portal>
              </Menubar.SubmenuRoot>
            </Menubar.Popup>
          </Menubar.Positioner>
        </Menubar.Portal>
      </Menubar.Menu>
    </Menubar.Root>
  );
}

describe('Menubar', () => {
  it('menubar.root: exposes a menubar and roves between triggers', async () => {
    render(<Fixture />);
    expect(screen.getByRole('menubar')).toBeVisible();
    const file = screen.getByRole('menuitem', { name: 'File' });
    const edit = screen.getByRole('menuitem', { name: 'Edit' });
    file.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(edit).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(file).toHaveFocus();
  });

  it('menubar.menu: opens a menu from a trigger', async () => {
    render(<Fixture />);
    await userEvent.click(screen.getByRole('menuitem', { name: 'File' }));
    expect(await screen.findByRole('menu')).toBeVisible();
    await userEvent.click(screen.getByRole('menuitem', { name: 'New' }));
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });

  it('menubar.submenu: opens a nested menu and returns with ArrowLeft', async () => {
    const user = userEvent.setup();
    render(<SubmenuFixture />);
    await user.click(screen.getByRole('menuitem', { name: 'File' }));
    const trigger = screen.getByRole('menuitem', { name: 'Share' });
    await user.click(trigger);
    const copyLink = await screen.findByRole('menuitem', { name: 'Copy link' });
    expect(copyLink).toBeVisible();

    await user.keyboard('{ArrowLeft}');
    await waitFor(() => expect(screen.queryByRole('menuitem', { name: 'Copy link' })).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());

    await user.click(trigger);
    await screen.findByRole('menuitem', { name: 'Copy link' });
    await user.click(screen.getByRole('menuitem', { name: 'Copy link' }));
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });
});
