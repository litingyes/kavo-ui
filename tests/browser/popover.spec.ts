import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Popover', () => {
  test('opens from the trigger with dialog semantics', async ({ page }) => {
    await gotoStory(page, 'components-popover--default');
    const trigger = page.getByRole('button', { name: 'Filters' });
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await trigger.click();
    const dialog = page.getByRole('dialog', { name: 'Filter results' });
    await expect(dialog).toBeVisible();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(trigger).toHaveAttribute('aria-controls', (await dialog.getAttribute('id')) ?? '');
    await expect(page.locator('[data-kavo-popover-positioner]')).toHaveAttribute(
      'data-positioned',
      '',
    );
  });

  test('Escape restores focus and outside press closes', async ({ page }) => {
    await gotoStory(page, 'components-popover--default');
    const trigger = page.getByRole('button', { name: 'Filters' });
    await trigger.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await dialog.focus();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
    await expect(trigger).toBeFocused();

    await trigger.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.mouse.click(10, 600);
    await expect(page.getByRole('dialog')).toBeHidden();
  });

  test('arrow is decorative and positioned', async ({ page }) => {
    await gotoStory(page, 'components-popover--with-arrow');
    await page.getByRole('button', { name: 'Details' }).click();
    await expect(page.locator('[data-kavo-popover-arrow]')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator('[data-kavo-popover-positioner]')).toHaveAttribute(
      'data-side',
      'top',
    );
  });
});
