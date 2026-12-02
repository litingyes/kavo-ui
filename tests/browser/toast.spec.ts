import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Toast', () => {
  test('shows a toast and dismisses it', async ({ page }) => {
    await gotoStory(page, 'components-toast--default');
    await page.getByRole('button', { name: 'Show toast' }).click();
    const status = page.getByRole('status');
    await expect(status).toBeVisible();
    await expect(status).toContainText('Saved');
    await page.getByRole('button', { name: 'Dismiss notification' }).click();
    await expect(status).toBeHidden();
  });

  test('open story exposes the toast text', async ({ page }) => {
    await gotoStory(page, 'components-toast--open');
    await expect(page.getByRole('status')).toContainText('Your changes were saved.');
  });
});
