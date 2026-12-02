import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { NavigationMenu } from './navigation-menu';

describe('UI NavigationMenu', () => {
  it('navigation-menu.styles: applies trigger and content classes', async () => {
    render(
      <NavigationMenu.Root aria-label="Main">
        <NavigationMenu.List>
          <NavigationMenu.Item value="products">
            <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <NavigationMenu.Link href="/analytics">Analytics</NavigationMenu.Link>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu.Root>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Products' }));
    expect(screen.getByRole('button', { name: 'Products' })).toHaveClass(
      'kavo-navigation-menu-trigger',
    );
    expect(screen.getByRole('region')).toHaveClass('kavo-navigation-menu-content');
    expect(screen.getByRole('link')).toHaveClass('kavo-navigation-menu-link');
  });
});
