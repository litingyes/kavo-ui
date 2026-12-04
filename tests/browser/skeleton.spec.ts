import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Skeleton', () => {
  test('skeleton.hidden: keeps placeholders out of the accessibility tree', async ({ page }) => {
    await gotoStory(page, 'components-skeleton--text');
    await expect(page.getByRole('status', { name: 'Loading profile' })).toBeVisible();
    const skeletons = page.locator('[data-kavo-skeleton]');
    await expect(skeletons).toHaveCount(3);
    await expect(skeletons.first()).toHaveAttribute('aria-hidden', 'true');
  });

  test('skeleton.variants: renders text, circle and rect shapes', async ({ page }) => {
    await gotoStory(page, 'components-skeleton--circle');
    await expect(page.locator('[data-kavo-skeleton][data-variant="circle"]')).toBeVisible();

    await gotoStory(page, 'components-skeleton--rect');
    await expect(page.locator('[data-kavo-skeleton][data-variant="rect"]')).toBeVisible();
  });

  test('skeleton.reduced-motion: stops pulsing when motion is reduced', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await gotoStory(page, 'components-skeleton--text');
    const animation = await page
      .locator('[data-kavo-skeleton]')
      .first()
      .evaluate((element) => getComputedStyle(element).animationName);
    expect(animation).toBe('none');
  });
});
