import { expect, test } from '@playwright/test';
import { styleCases } from './style-contract';
import { gotoStory } from './utils';

test.describe('Visual baselines (local only)', () => {
  test.skip(process.env.VISUAL !== '1', 'Set VISUAL=1 to update or compare visual baselines.');
  test.skip(
    ({ browserName }) => browserName !== 'chromium',
    'Visual baselines are generated on Chromium for one platform.',
  );

  for (const styleCase of styleCases) {
    test(`${styleCase.component} light and dark`, async ({ page }) => {
      await gotoStory(page, styleCase.id, 'light');
      await expect(page.locator(styleCase.root).first()).toBeVisible();
      await expect(page).toHaveScreenshot(`${styleCase.component}-light.png`);

      await gotoStory(page, styleCase.id, 'dark');
      await expect(page.locator(styleCase.root).first()).toBeVisible();
      await expect(page).toHaveScreenshot(`${styleCase.component}-dark.png`);
    });
  }
});
