import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('PreviewCard', () => {
  test('opens on hover with a named dialog', async ({ page }) => {
    await gotoStory(page, 'components-previewcard--default');
    const trigger = page.getByRole('button', { name: 'Ada Lovelace' });
    await trigger.hover();
    const dialog = page.getByRole('dialog', { name: 'Ada Lovelace' });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(
      'Mathematician and writer, known for the first published algorithm.',
    );
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  });

  test('closes when the pointer leaves', async ({ page }) => {
    await gotoStory(page, 'components-previewcard--default');
    const trigger = page.getByRole('button', { name: 'Ada Lovelace' });
    await trigger.hover();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.mouse.move(4, 4);
    await expect(page.getByRole('dialog')).toBeHidden();
  });

  test('opens on focus, closes on Escape and exposes position data', async ({ page }) => {
    await gotoStory(page, 'components-previewcard--with-arrow');
    const trigger = page.getByRole('button', { name: 'Kavo UI' });
    await trigger.focus();
    await expect(page.getByRole('dialog', { name: 'Kavo UI' })).toBeVisible();
    await expect(page.locator('[data-kavo-preview-card-positioner]')).toHaveAttribute(
      'data-positioned',
      '',
    );
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
  });
});
