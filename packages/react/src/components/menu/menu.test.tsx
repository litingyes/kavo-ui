import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Menu } from './menu';

describe('UI Menu', () => {
  it('menu.styles: applies trigger and popup classes', async () => {
    render(
      <Menu.Root>
        <Menu.Trigger>Actions</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner data-testid="positioner">
            <Menu.Popup>
              <Menu.Item>Rename</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Actions' }));
    expect(screen.getByRole('menu')).toHaveClass('kavo-menu-popup');
    expect(screen.getByRole('menuitem')).toHaveClass('kavo-menu-item');
    expect(screen.getByTestId('positioner')).toHaveClass('kavo-menu-positioner');
    expect(screen.getByRole('button', { name: 'Actions' })).toHaveClass('kavo-menu-trigger');
  });

  it('menu.styles: applies submenu trigger classes', () => {
    render(
      <Menu.Root defaultOpen>
        <Menu.Trigger>Actions</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.SubmenuRoot>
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
    expect(screen.getByRole('menuitem', { name: 'Share' })).toHaveClass(
      'kavo-menu-item',
      'kavo-menu-submenu-trigger',
    );
  });
});
