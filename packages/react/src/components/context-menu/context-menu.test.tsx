import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ContextMenu } from './context-menu';

describe('UI ContextMenu', () => {
  it('context-menu.styles: applies trigger, positioner and popup classes', () => {
    render(
      <ContextMenu.Root>
        <ContextMenu.Trigger>Area</ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner data-testid="positioner">
            <ContextMenu.Popup>
              <ContextMenu.Item>Rename</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>,
    );
    fireEvent.contextMenu(screen.getByText('Area'), { clientX: 10, clientY: 10 });
    expect(screen.getByRole('menu')).toHaveClass('kavo-menu-popup', 'kavo-context-menu-popup');
    expect(screen.getByTestId('positioner')).toHaveClass('kavo-context-menu-positioner');
    expect(screen.getByRole('button', { name: 'Area' })).toHaveClass('kavo-context-menu-trigger');
  });

  it('context-menu.styles: styles submenu triggers with the menu item class', () => {
    render(
      <ContextMenu.Root>
        <ContextMenu.Trigger>Area</ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.SubmenuRoot>
                <ContextMenu.SubmenuTrigger>Share</ContextMenu.SubmenuTrigger>
              </ContextMenu.SubmenuRoot>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>,
    );
    fireEvent.contextMenu(screen.getByText('Area'), { clientX: 10, clientY: 10 });
    expect(screen.getByRole('menuitem', { name: 'Share' })).toHaveClass(
      'kavo-menu-item',
      'kavo-menu-submenu-trigger',
    );
  });
});
