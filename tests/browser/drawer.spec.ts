import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Drawer', () => {
  test('opens on the requested side and closes', async ({ page }) => {
    await gotoStory(page, 'components-drawer--default');
    await page.getByRole('button', { name: 'Open drawer' }).click();
    const dialog = page.getByRole('dialog', { name: 'Settings' });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('data-side', 'right');
    await page.getByRole('button', { name: 'Close' }).click();
    await expect(dialog).toBeHidden();
  });

  test('bottom drawer uses the bottom side', async ({ page }) => {
    await gotoStory(page, 'components-drawer--bottom');
    await page.getByRole('button', { name: 'Open bottom drawer' }).click();
    await expect(page.getByRole('dialog')).toHaveAttribute('data-side', 'bottom');
  });

  test('open story is already expanded', async ({ page }) => {
    await gotoStory(page, 'components-drawer--open');
    await expect(page.getByRole('dialog', { name: 'Settings' })).toBeVisible();
  });
});
