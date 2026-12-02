import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Drawer } from './drawer';

describe('UI Drawer', () => {
  it('drawer.styles: applies drawer classes and side', async () => {
    render(
      <Drawer.Root side="right">
        <Drawer.Trigger>Open drawer</Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Backdrop />
          <Drawer.Content>
            <Drawer.Title>Settings</Drawer.Title>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Open drawer' }));
    expect(screen.getByRole('dialog')).toHaveClass('kavo-drawer-content');
    expect(screen.getByRole('dialog')).toHaveAttribute('data-side', 'right');
  });
});
