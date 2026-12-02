import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Menubar', () => {
  test('roves between top-level menus and opens one', async ({ page }) => {
    await gotoStory(page, 'components-menubar--default');
    const menubar = page.getByRole('menubar');
    await expect(menubar).toBeVisible();
    const file = page.getByRole('menuitem', { name: 'File' });
    const edit = page.getByRole('menuitem', { name: 'Edit' });
    await file.focus();
    await page.keyboard.press('ArrowRight');
    await expect(edit).toBeFocused();
    await page.keyboard.press('ArrowLeft');
    await expect(file).toBeFocused();
    await file.click();
    await expect(page.getByRole('menu')).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'New' })).toBeFocused();
  });
});
