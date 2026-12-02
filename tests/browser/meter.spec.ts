import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Meter', () => {
  test('exposes meter values and the optimal status', async ({ page }) => {
    await gotoStory(page, 'components-meter--default');
    const meter = page.getByRole('meter', { name: 'Storage used' });
    await expect(meter).toHaveAttribute('aria-valuenow', '60');
    await expect(meter).toHaveAttribute('data-status', 'optimal');
    await expect(page.locator('[data-kavo-meter-indicator]')).toHaveAttribute(
      'data-status',
      'optimal',
    );
  });

  test('poor status reaches the indicator', async ({ page }) => {
    await gotoStory(page, 'components-meter--poor');
    await expect(page.getByRole('meter')).toHaveAttribute('data-status', 'poor');
    await expect(page.locator('[data-kavo-meter-indicator]')).toHaveAttribute(
      'data-status',
      'poor',
    );
  });
});
