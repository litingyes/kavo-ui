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
