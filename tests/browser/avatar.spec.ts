import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Avatar', () => {
  test('loads the image and hides the fallback', async ({ page }) => {
    await gotoStory(page, 'components-avatar--default');
    const image = page.getByRole('img', { name: 'Ada Lovelace' });
    await expect(image).toBeVisible();
    await expect(image).toHaveAttribute('data-status', 'loaded');
    await expect(page.locator('#storybook-root').getByText('AL', { exact: true })).toBeHidden();
  });

  test('shows the fallback after an image error', async ({ page }) => {
    await gotoStory(page, 'components-avatar--fallback');
    await expect(page.locator('#storybook-root').getByText('AL', { exact: true })).toBeVisible();
    await expect(page.locator('[data-kavo-avatar]')).toHaveAttribute('data-status', 'error');
  });

  test('sizes story keeps every avatar visible', async ({ page }) => {
    await gotoStory(page, 'components-avatar--sizes');
    await expect(page.locator('[data-kavo-avatar]')).toHaveCount(3);
  });
});
