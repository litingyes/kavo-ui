import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Progress', () => {
  test('exposes the progressbar value and indicator width', async ({ page }) => {
    await gotoStory(page, 'components-progress--default');
    const bar = page.getByRole('progressbar', { name: 'Uploading files' });
    await expect(bar).toHaveAttribute('aria-valuenow', '40');
    const indicator = page.locator('[data-kavo-progress-indicator]');
    await expect(indicator).toHaveAttribute('data-state', 'progressing');
    await expect
      .poll(() => indicator.evaluate((element) => element.getBoundingClientRect().width))
      .toBeGreaterThan(0);
  });

  test('indeterminate omits aria-valuenow', async ({ page }) => {
    await gotoStory(page, 'components-progress--indeterminate');
    const bar = page.getByRole('progressbar', { name: 'Preparing upload' });
    await expect(bar).not.toHaveAttribute('aria-valuenow');
    await expect(bar).toHaveAttribute('data-state', 'indeterminate');
  });

  test('complete marks the state', async ({ page }) => {
    await gotoStory(page, 'components-progress--complete');
    await expect(page.getByRole('progressbar', { name: 'Upload complete' })).toHaveAttribute(
      'data-state',
      'complete',
    );
  });
});
