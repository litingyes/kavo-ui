import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Menu', () => {
  test('opens and focuses the first item', async ({ page }) => {
    await gotoStory(page, 'components-menu--default');
    const trigger = page.getByRole('button', { name: 'Actions' });
    await trigger.click();
    await expect(page.getByRole('menu')).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'Rename' })).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('menuitem', { name: 'Duplicate' })).toBeFocused();
  });

  test('typeahead moves focus to a matching item', async ({ page }) => {
    await gotoStory(page, 'components-menu--default');
    await page.getByRole('button', { name: 'Actions' }).click();
    await expect(page.getByRole('menuitem', { name: 'Rename' })).toBeFocused();
    await page.keyboard.press('d');
    await expect(page.getByRole('menuitem', { name: 'Duplicate' })).toBeFocused();
  });

  test('selecting an item closes the menu', async ({ page }) => {
    await gotoStory(page, 'components-menu--default');
    await page.getByRole('button', { name: 'Actions' }).click();
    await page.getByRole('menuitem', { name: 'Rename' }).click();
    await expect(page.getByRole('menu')).toBeHidden();
  });

  test('submenu opens on hover and Escape closes one level', async ({ page }) => {
    await gotoStory(page, 'components-menu--submenu');
    await page.getByRole('button', { name: 'Actions' }).click();
    const share = page.getByRole('menuitem', { name: 'Share' });
    await share.hover();
    const copyLink = page.getByRole('menuitem', { name: 'Copy link' });
    await expect(copyLink).toBeVisible();
    await expect(copyLink).toBeFocused();
    await expect(page.getByRole('menuitem', { name: 'Move to' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );

    await page.keyboard.press('Escape');
    await expect(copyLink).toBeHidden();
    await expect(share).toBeFocused();
    await expect(page.getByRole('menu')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.getByRole('menu')).toBeHidden();
  });

  test('submenu ArrowRight opens and ArrowLeft returns to the trigger', async ({ page }) => {
    await gotoStory(page, 'components-menu--submenu');
    await page.getByRole('button', { name: 'Actions' }).click();
    await expect(page.getByRole('menuitem', { name: 'Rename' })).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('menuitem', { name: 'Duplicate' })).toBeFocused();
    await page.keyboard.press('ArrowDown');
    const share = page.getByRole('menuitem', { name: 'Share' });
    await expect(share).toBeFocused();

    await page.keyboard.press('ArrowRight');
    const copyLink = page.getByRole('menuitem', { name: 'Copy link' });
    await expect(copyLink).toBeFocused();

    await page.keyboard.press('ArrowLeft');
    await expect(copyLink).toBeHidden();
    await expect(share).toBeFocused();
  });

  test('submenu hover switches siblings and clicking outside closes the tree', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Narrow touch viewports let the open submenu cover sibling triggers.');
    await gotoStory(page, 'components-menu--submenu');
    await page.getByRole('button', { name: 'Actions' }).click();
    await page.getByRole('menuitem', { name: 'Share' }).hover();
    await expect(page.getByRole('menuitem', { name: 'Copy link' })).toBeVisible();

    await page.getByRole('menuitem', { name: 'Move to' }).hover();
    await expect(page.getByRole('menuitem', { name: 'Inbox' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'Inbox' })).toBeFocused();
    await expect(page.getByRole('menuitem', { name: 'Copy link' })).toBeHidden();

    await page.mouse.click(10, 600);
    await expect(page.getByRole('menu')).toBeHidden();
  });

  test('submenu uses inline-end placement in RTL', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await gotoStory(page, 'components-menu--submenu-rtl');
    const trigger = page.getByRole('menuitem', { name: 'مشاركة' });
    const submenuItem = page.getByRole('menuitem', { name: 'نسخ الرابط' });
    await expect(submenuItem).toBeVisible();

    const positioner = page.locator('[data-kavo-menu-positioner]').last();
    await expect(positioner).toHaveAttribute('data-side', 'left');
    const triggerBox = await trigger.boundingBox();
    const submenuBox = await positioner.boundingBox();
    if (!triggerBox || !submenuBox) throw new Error('Expected submenu geometry.');
    expect(submenuBox.x + submenuBox.width).toBeLessThanOrEqual(triggerBox.x + 1);
  });

  test('checkbox and radio items expose state', async ({ page }) => {
    await gotoStory(page, 'components-menu--checkbox');
    const checkbox = page.getByRole('menuitemcheckbox', { name: 'Show sidebar' });
    await expect(checkbox).toHaveAttribute('aria-checked', 'true');
    await checkbox.click();
    await expect(checkbox).toHaveAttribute('aria-checked', 'false');
    await expect(page.getByRole('menu')).toBeVisible();

    await gotoStory(page, 'components-menu--radio');
    await expect(page.getByRole('menuitemradio', { name: 'Name' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
    await page.getByRole('menuitemradio', { name: 'Date' }).click();
    await expect(page.getByRole('menu')).toBeHidden();
  });
});
