import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Menubar', () => {
  test('submenu opens from a menubar menu and closes the tree', async ({ page }) => {
    await gotoStory(page, 'components-menubar--submenu');
    await page.getByRole('menuitem', { name: 'File' }).click();
    const share = page.getByRole('menuitem', { name: 'Share' });
    await share.click();
    const copyLink = page.getByRole('menuitem', { name: 'Copy link' });
    await expect(copyLink).toBeVisible();

    await page.keyboard.press('ArrowLeft');
    await expect(copyLink).toBeHidden();
    await expect(share).toBeFocused();

    await page.keyboard.press('ArrowRight');
    await expect(copyLink).toBeVisible();
    await copyLink.click();
    await expect(page.getByRole('menu')).toBeHidden();
  });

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
