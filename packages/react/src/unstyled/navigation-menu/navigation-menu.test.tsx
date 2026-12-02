import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { NavigationMenu } from './navigation-menu';

function Fixture(): React.ReactElement {
  return (
    <NavigationMenu.Root aria-label="Main">
      <NavigationMenu.List>
        <NavigationMenu.Item value="products">
          <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="/analytics">Analytics</NavigationMenu.Link>
            <NavigationMenu.Link href="/automation">Automation</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item value="docs">
          <NavigationMenu.Trigger>Docs</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="/guide">Guide</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}

describe('NavigationMenu', () => {
  it('navigation-menu.trigger: opens and links a named region', async () => {
    render(<Fixture />);
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeVisible();
    const trigger = screen.getByRole('button', { name: 'Products' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const region = screen.getByRole('region', { name: 'Products' });
    expect(region).toBeVisible();
    expect(trigger).toHaveAttribute('aria-controls', region.id);
  });

  it('navigation-menu.hover: opens on pointer enter', async () => {
    render(<Fixture />);
    await userEvent.hover(screen.getByRole('button', { name: 'Docs' }));
    expect(screen.getByRole('region', { name: 'Docs' })).toBeVisible();
  });

  it('navigation-menu.keyboard: arrows move focus and Escape closes', async () => {
    render(<Fixture />);
    const products = screen.getByRole('button', { name: 'Products' });
    const docs = screen.getByRole('button', { name: 'Docs' });
    products.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(docs).toHaveFocus();
    await userEvent.click(docs);
    expect(screen.getByRole('region', { name: 'Docs' })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await waitFor(() =>
      expect(screen.queryByRole('region', { name: 'Docs' })).not.toBeInTheDocument(),
    );
  });

  it('navigation-menu.link: closes the menu and keeps native link semantics', async () => {
    render(<Fixture />);
    await userEvent.click(screen.getByRole('button', { name: 'Products' }));
    const link = screen.getByRole('link', { name: 'Analytics' });
    expect(link).toHaveAttribute('href', '/analytics');
    await userEvent.click(link);
    await waitFor(() =>
      expect(screen.queryByRole('region', { name: 'Products' })).not.toBeInTheDocument(),
    );
  });
});
