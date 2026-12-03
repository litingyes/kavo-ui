import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Menu } from './menu';

function SubmenuFixture({ onSelect }: { onSelect?: () => void } = {}): React.ReactElement {
  return (
    <Menu.Root>
      <Menu.Trigger>Actions</Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner>
          <Menu.Popup>
            <Menu.Item>Rename</Menu.Item>
            <Menu.Item>Duplicate</Menu.Item>
            <Menu.CheckboxItem defaultChecked>Show grid</Menu.CheckboxItem>
            <Menu.SubmenuRoot>
              <Menu.SubmenuTrigger>Share</Menu.SubmenuTrigger>
              <Menu.Portal>
                <Menu.Positioner>
                  <Menu.Popup>
                    <Menu.Item onSelect={onSelect}>Copy link</Menu.Item>
                    <Menu.Item>Email</Menu.Item>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.SubmenuRoot>
            <Menu.SubmenuRoot>
              <Menu.SubmenuTrigger>Move to</Menu.SubmenuTrigger>
              <Menu.Portal>
                <Menu.Positioner>
                  <Menu.Popup>
                    <Menu.Item>Inbox</Menu.Item>
                    <Menu.Item>Archive</Menu.Item>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.SubmenuRoot>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

function NestedFixture(): React.ReactElement {
  return (
    <Menu.Root>
      <Menu.Trigger>Actions</Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner>
          <Menu.Popup>
            <Menu.SubmenuRoot>
              <Menu.SubmenuTrigger>More</Menu.SubmenuTrigger>
              <Menu.Portal>
                <Menu.Positioner>
                  <Menu.Popup>
                    <Menu.SubmenuRoot>
                      <Menu.SubmenuTrigger>Deeper</Menu.SubmenuTrigger>
                      <Menu.Portal>
                        <Menu.Positioner>
                          <Menu.Popup>
                            <Menu.Item>Final action</Menu.Item>
                          </Menu.Popup>
                        </Menu.Positioner>
                      </Menu.Portal>
                    </Menu.SubmenuRoot>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.SubmenuRoot>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

describe('Menu submenu', () => {
  it('menu.submenu: opens a nested menu and closes the tree on select', async () => {
    const onSelect = vi.fn<() => void>();
    const user = userEvent.setup();
    render(<SubmenuFixture onSelect={onSelect} />);

    await user.click(screen.getByRole('button', { name: 'Actions' }));
    const trigger = screen.getByRole('menuitem', { name: 'Share' });
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).not.toHaveAttribute('aria-controls');

    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(trigger).toHaveAttribute('aria-controls');
    expect(await screen.findByRole('menuitem', { name: 'Copy link' })).toHaveFocus();

    await user.click(screen.getByRole('menuitem', { name: 'Copy link' }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });

  it('menu.submenu: supports three nested levels', async () => {
    const user = userEvent.setup();
    render(<NestedFixture />);

    await user.click(screen.getByRole('button', { name: 'Actions' }));
    await user.click(screen.getByRole('menuitem', { name: 'More' }));
    expect(await screen.findByRole('menuitem', { name: 'Deeper' })).toBeVisible();
    await user.click(screen.getByRole('menuitem', { name: 'Deeper' }));
    expect(await screen.findByRole('menuitem', { name: 'Final action' })).toBeVisible();
    await user.click(screen.getByRole('menuitem', { name: 'Final action' }));
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });

  it('menu.submenu-keyboard: ArrowRight opens, ArrowLeft closes and restores focus', async () => {
    const user = userEvent.setup();
    render(<SubmenuFixture />);

    await user.click(screen.getByRole('button', { name: 'Actions' }));
    await user.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}');
    const trigger = screen.getByRole('menuitem', { name: 'Share' });
    expect(trigger).toHaveFocus();

    await user.keyboard('{ArrowRight}');
    const copyLink = await screen.findByRole('menuitem', { name: 'Copy link' });
    expect(copyLink).toHaveFocus();

    await user.keyboard('{ArrowLeft}');
    await waitFor(() => expect(screen.queryByRole('menuitem', { name: 'Copy link' })).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());

    await user.keyboard('{ArrowRight}');
    await screen.findByRole('menuitem', { name: 'Copy link' });
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('menuitem', { name: 'Copy link' })).toBeNull());
    expect(screen.getByRole('menuitem', { name: 'Rename' })).toBeVisible();

    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });

  it('menu.submenu-keyboard: closeParentOnEsc closes the whole tree', async () => {
    const user = userEvent.setup();
    render(
      <Menu.Root>
        <Menu.Trigger>Actions</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.SubmenuRoot closeParentOnEsc>
                <Menu.SubmenuTrigger>Share</Menu.SubmenuTrigger>
                <Menu.Portal>
                  <Menu.Positioner>
                    <Menu.Popup>
                      <Menu.Item>Copy link</Menu.Item>
                    </Menu.Popup>
                  </Menu.Positioner>
                </Menu.Portal>
              </Menu.SubmenuRoot>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>,
    );

    await user.click(screen.getByRole('button', { name: 'Actions' }));
    await user.click(screen.getByRole('menuitem', { name: 'Share' }));
    await screen.findByRole('menuitem', { name: 'Copy link' });
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });

  it('menu.submenu-hover: opens on hover and closes when the pointer leaves', async () => {
    const user = userEvent.setup();
    render(<SubmenuFixture />);

    await user.click(screen.getByRole('button', { name: 'Actions' }));
    await user.hover(screen.getByRole('menuitem', { name: 'Share' }));
    const copyLink = await screen.findByRole('menuitem', { name: 'Copy link' });
    expect(copyLink).toBeVisible();

    await user.hover(screen.getByRole('menuitem', { name: 'Rename' }));
    await waitFor(() => expect(screen.queryByRole('menuitem', { name: 'Copy link' })).toBeNull());
    expect(screen.getByRole('menu')).toBeVisible();
  });

  it('menu.submenu-hover: opening a sibling closes the previous submenu', async () => {
    const user = userEvent.setup();
    render(<SubmenuFixture />);

    await user.click(screen.getByRole('button', { name: 'Actions' }));
    await user.hover(screen.getByRole('menuitem', { name: 'Share' }));
    await screen.findByRole('menuitem', { name: 'Copy link' });

    await user.hover(screen.getByRole('menuitem', { name: 'Move to' }));
    const inbox = await screen.findByRole('menuitem', { name: 'Inbox' });
    await waitFor(() => expect(screen.queryByRole('menuitem', { name: 'Copy link' })).toBeNull());
    expect(inbox).toHaveFocus();
    expect(screen.getByRole('menuitem', { name: 'Rename' })).toBeVisible();
  });

  it('menu.submenu-outside: clicking a parent item closes only the submenu', async () => {
    const user = userEvent.setup();
    render(<SubmenuFixture />);

    await user.click(screen.getByRole('button', { name: 'Actions' }));
    await user.click(screen.getByRole('menuitem', { name: 'Share' }));
    await screen.findByRole('menuitem', { name: 'Copy link' });

    await user.click(screen.getByRole('menuitemcheckbox', { name: 'Show grid' }));
    await waitFor(() => expect(screen.queryByRole('menuitem', { name: 'Copy link' })).toBeNull());
    expect(screen.getByRole('menu')).toBeVisible();
    expect(screen.getByRole('menuitemcheckbox', { name: 'Show grid' })).toBeVisible();
  });

  it('menu.submenu-outside: clicking outside closes the whole tree', async () => {
    const user = userEvent.setup();
    render(<SubmenuFixture />);

    await user.click(screen.getByRole('button', { name: 'Actions' }));
    await user.click(screen.getByRole('menuitem', { name: 'Share' }));
    await screen.findByRole('menuitem', { name: 'Copy link' });

    fireEvent.pointerDown(document.body);
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });

  it('menu.submenu: disabled submenus do not open', async () => {
    const user = userEvent.setup();
    render(
      <Menu.Root defaultOpen>
        <Menu.Trigger>Actions</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.SubmenuRoot disabled>
                <Menu.SubmenuTrigger>Share</Menu.SubmenuTrigger>
                <Menu.Portal>
                  <Menu.Positioner>
                    <Menu.Popup>
                      <Menu.Item>Copy link</Menu.Item>
                    </Menu.Popup>
                  </Menu.Positioner>
                </Menu.Portal>
              </Menu.SubmenuRoot>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>,
    );

    const trigger = screen.getByRole('menuitem', { name: 'Share' });
    expect(trigger).toHaveAttribute('aria-disabled', 'true');
    await user.click(trigger);
    expect(screen.queryByRole('menuitem', { name: 'Copy link' })).toBeNull();
  });
});
