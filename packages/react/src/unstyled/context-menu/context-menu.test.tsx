import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ContextMenu } from './context-menu';

function Fixture({ onSelect }: { onSelect?: () => void } = {}): React.ReactElement {
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger>Right-click this area</ContextMenu.Trigger>
      <ContextMenu.Portal>
        <ContextMenu.Positioner data-testid="positioner">
          <ContextMenu.Popup>
            <ContextMenu.Item onSelect={onSelect}>Rename</ContextMenu.Item>
            <ContextMenu.Item>Duplicate</ContextMenu.Item>
          </ContextMenu.Popup>
        </ContextMenu.Positioner>
      </ContextMenu.Portal>
    </ContextMenu.Root>
  );
}

function SubmenuFixture(): React.ReactElement {
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger>Right-click this area</ContextMenu.Trigger>
      <ContextMenu.Portal>
        <ContextMenu.Positioner data-testid="root-positioner">
          <ContextMenu.Popup>
            <ContextMenu.Item>Rename</ContextMenu.Item>
            <ContextMenu.SubmenuRoot>
              <ContextMenu.SubmenuTrigger>Share</ContextMenu.SubmenuTrigger>
              <ContextMenu.Portal>
                <ContextMenu.Positioner data-testid="submenu-positioner">
                  <ContextMenu.Popup>
                    <ContextMenu.Item>Copy link</ContextMenu.Item>
                  </ContextMenu.Popup>
                </ContextMenu.Positioner>
              </ContextMenu.Portal>
            </ContextMenu.SubmenuRoot>
          </ContextMenu.Popup>
        </ContextMenu.Positioner>
      </ContextMenu.Portal>
    </ContextMenu.Root>
  );
}

describe('ContextMenu', () => {
  it('context-menu.trigger: opens at the pointer position', async () => {
    render(<Fixture />);
    const trigger = screen.getByText('Right-click this area');
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
    fireEvent.contextMenu(trigger, { clientX: 120, clientY: 80 });

    const menu = screen.getByRole('menu');
    expect(menu).toBeVisible();
    expect(screen.getByTestId('positioner').style.transform).toContain('translate3d(120px, 80px');

    await waitFor(() => expect(screen.getByRole('menuitem', { name: 'Rename' })).toHaveFocus());
    await userEvent.click(screen.getByRole('menuitem', { name: 'Rename' }));
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });

  it('context-menu.keyboard: Shift+F10 opens and Escape closes', async () => {
    render(<Fixture />);
    const trigger = screen.getByText('Right-click this area');
    trigger.focus();
    await userEvent.keyboard('{Shift>}{F10}{/Shift}');
    expect(await screen.findByRole('menu')).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });

  it('context-menu.submenu: opens a trigger-anchored nested menu', async () => {
    const user = userEvent.setup();
    render(<SubmenuFixture />);
    const trigger = screen.getByText('Right-click this area');
    fireEvent.contextMenu(trigger, { clientX: 120, clientY: 80 });

    await user.click(screen.getByRole('menuitem', { name: 'Share' }));
    expect(await screen.findByRole('menuitem', { name: 'Copy link' })).toBeVisible();
    expect(screen.getAllByRole('menu')).toHaveLength(2);
    expect(screen.getByTestId('root-positioner')).toHaveAttribute(
      'data-kavo-context-menu-positioner',
    );
    expect(screen.getByTestId('submenu-positioner')).toHaveAttribute('data-kavo-menu-positioner');
    expect(screen.getByTestId('submenu-positioner')).not.toHaveAttribute(
      'data-kavo-context-menu-positioner',
    );

    await user.click(screen.getByRole('menuitem', { name: 'Copy link' }));
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });
});
