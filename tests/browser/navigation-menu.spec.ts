import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('NavigationMenu', () => {
  test('opens a named region from the trigger', async ({ page }) => {
    await gotoStory(page, 'components-navigationmenu--default');
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible();
    const trigger = page.getByRole('button', { name: 'Products' });
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('region', { name: 'Products' })).toBeVisible();
  });

  test('hover opens another menu and Escape closes', async ({ page }) => {
    await gotoStory(page, 'components-navigationmenu--default');
    await page.getByRole('button', { name: 'Docs' }).hover();
    await expect(page.getByRole('region', { name: 'Docs' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('region', { name: 'Docs' })).toBeHidden();
  });
});
