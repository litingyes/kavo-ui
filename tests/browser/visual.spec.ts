import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Visual baselines (local only)', () => {
  test.skip(process.env.VISUAL !== '1', 'Set VISUAL=1 to update or compare visual baselines.');
  test.skip(
    ({ browserName }) => browserName !== 'chromium',
    'Visual baselines are generated on Chromium for one platform.',
  );

  test('button primary light and dark', async ({ page }) => {
    await gotoStory(page, 'components-button--primary', 'light');
    await expect(page).toHaveScreenshot('button-primary-light.png');

    await gotoStory(page, 'components-button--primary', 'dark');
    await expect(page).toHaveScreenshot('button-primary-dark.png');
  });

  test('field invalid', async ({ page }) => {
    await gotoStory(page, 'components-field--invalid');
    await expect(page).toHaveScreenshot('field-invalid.png');
  });

  test('tabs underline', async ({ page }) => {
    await gotoStory(page, 'components-tabs--underline');
    await expect(page).toHaveScreenshot('tabs-underline.png');
  });

  test('dialog open light and dark', async ({ page }) => {
    await gotoStory(page, 'components-dialog--open', 'light');
    await expect(page).toHaveScreenshot('dialog-open-light.png');

    await gotoStory(page, 'components-dialog--open', 'dark');
    await expect(page).toHaveScreenshot('dialog-open-dark.png');
  });
});
