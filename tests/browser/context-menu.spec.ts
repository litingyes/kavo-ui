import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('ContextMenu', () => {
  test('right-click opens the menu at the pointer', async ({ page }) => {
    await gotoStory(page, 'components-contextmenu--default');
    const area = page.getByText('Right-click this area');
    const box = await area.boundingBox();
    if (!box) throw new Error('Expected the context area to have a box.');
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2, { button: 'right' });
    const menu = page.getByRole('menu');
    await expect(menu).toBeVisible();
    await expect(page.locator('[data-kavo-context-menu-positioner]')).toHaveAttribute(
      'data-positioned',
      '',
    );
    await page.getByRole('menuitem', { name: 'Rename' }).click();
    await expect(menu).toBeHidden();
  });

  test('submenu opens at the trigger and selecting closes the tree', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await gotoStory(page, 'components-contextmenu--submenu');
    const area = page.getByText('Right-click this area');
    const box = await area.boundingBox();
    if (!box) throw new Error('Expected the context area to have a box.');
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2, { button: 'right' });

    const share = page.getByRole('menuitem', { name: 'Share' });
    await share.click();
    const copyLink = page.getByRole('menuitem', { name: 'Copy link' });
    await expect(copyLink).toBeVisible();
    await expect(copyLink).toBeFocused();

    const submenuPositioner = page.locator('[data-kavo-menu-positioner]').last();
    await expect(submenuPositioner).toHaveAttribute('data-side', 'right');
    const triggerBox = await share.boundingBox();
    const submenuBox = await submenuPositioner.boundingBox();
    if (!triggerBox || !submenuBox) throw new Error('Expected submenu geometry.');
    expect(submenuBox.x).toBeGreaterThanOrEqual(triggerBox.x + triggerBox.width);

    await copyLink.click();
    await expect(page.getByRole('menu')).toBeHidden();
  });

  test('Shift+F10 opens from the keyboard and Escape closes', async ({ page }) => {
    await gotoStory(page, 'components-contextmenu--default');
    const area = page.getByText('Right-click this area');
    await area.focus();
    await page.keyboard.press('Shift+F10');
    await expect(page.getByRole('menu')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('menu')).toBeHidden();
  });
});
