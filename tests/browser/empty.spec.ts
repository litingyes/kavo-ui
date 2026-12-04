import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Empty', () => {
  test('empty.heading: renders the empty title as a heading', async ({ page }) => {
    await gotoStory(page, 'components-empty--default');
    await expect(page.getByRole('heading', { level: 3, name: 'No projects found' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'New project' })).toBeVisible();
  });

  test('empty.announce: exposes a status region for in-page results', async ({ page }) => {
    await gotoStory(page, 'components-empty--announce');
    const status = page.getByRole('status');
    await expect(status).toBeVisible();
    await expect(status.getByRole('heading', { level: 2 })).toHaveText(
      'No members match “designer”',
    );
  });

  test('empty.parts: hides decorative media', async ({ page }) => {
    await gotoStory(page, 'components-empty--default');
    const media = page.locator('[data-kavo-empty-media]');
    await expect(media).toHaveCount(1);
    await expect(media).toHaveAttribute('aria-hidden', 'true');
  });
});
