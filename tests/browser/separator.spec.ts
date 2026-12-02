import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Separator', () => {
  test('horizontal separator uses an hr', async ({ page }) => {
    await gotoStory(page, 'components-separator--horizontal');
    const separator = page.getByRole('separator').first();
    await expect(separator).toHaveJSProperty('tagName', 'HR');
  });

  test('vertical separator exposes aria-orientation', async ({ page }) => {
    await gotoStory(page, 'components-separator--vertical');
    await expect(page.getByRole('separator')).toHaveAttribute('aria-orientation', 'vertical');
  });

  test('decorative separator is hidden from the accessibility tree', async ({ page }) => {
    await gotoStory(page, 'components-separator--decorative');
    await expect(page.getByRole('separator')).toHaveCount(0);
    await expect(page.locator('[data-kavo-separator]')).toHaveCount(1);
  });
});
