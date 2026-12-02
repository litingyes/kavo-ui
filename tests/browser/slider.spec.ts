import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Slider', () => {
  test('clicking the track moves the thumb and updates aria-valuenow', async ({ page }) => {
    await gotoStory(page, 'components-slider--default');
    const slider = page.getByRole('slider', { name: 'Volume' });
    await expect(slider).toHaveAttribute('aria-valuenow', '40');

    const control = page.locator('[data-kavo-slider-control]');
    const box = await control.boundingBox();
    if (!box) throw new Error('Expected the slider control to have a box.');
    await page.mouse.click(box.x + box.width * 0.75, box.y + box.height / 2);
    await expect(slider).toHaveAttribute('aria-valuenow', '75');
  });

  test('keyboard arrows and Home/End update the value', async ({ page }) => {
    await gotoStory(page, 'components-slider--default');
    const slider = page.getByRole('slider', { name: 'Volume' });
    await slider.focus();
    await page.keyboard.press('ArrowRight');
    await expect(slider).toHaveAttribute('aria-valuenow', '41');
    await page.keyboard.press('End');
    await expect(slider).toHaveAttribute('aria-valuenow', '100');
    await page.keyboard.press('Home');
    await expect(slider).toHaveAttribute('aria-valuenow', '0');
  });

  test('range slider has two thumbs in order', async ({ page }) => {
    await gotoStory(page, 'components-slider--range');
    const thumbs = page.getByRole('slider');
    await expect(thumbs).toHaveCount(2);
    await expect(thumbs.nth(0)).toHaveAttribute('aria-valuenow', '20');
    await expect(thumbs.nth(1)).toHaveAttribute('aria-valuenow', '80');
  });

  test('disabled slider cannot change', async ({ page }) => {
    await gotoStory(page, 'components-slider--disabled');
    const slider = page.getByRole('slider', { name: 'Volume' });
    await expect(slider).toHaveAttribute('aria-disabled', 'true');
    await expect(slider).toHaveAttribute('tabindex', '-1');
  });
});
