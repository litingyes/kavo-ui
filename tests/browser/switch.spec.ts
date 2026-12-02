import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Switch', () => {
  test('toggles with click and Space', async ({ page }) => {
    await gotoStory(page, 'components-switch--default');
    const control = page.getByRole('switch', { name: 'Wi-Fi' });

    await expect(control).not.toBeChecked();
    await control.click();
    await expect(control).toBeChecked();
    await expect(control.locator('..')).toHaveAttribute('data-state', 'checked');

    await control.focus();
    await page.keyboard.press('Space');
    await expect(control).not.toBeChecked();
  });

  test('checked story is on and disabled story cannot change', async ({ page }) => {
    await gotoStory(page, 'components-switch--checked');
    await expect(page.getByRole('switch', { name: 'Product updates' })).toBeChecked();

    await gotoStory(page, 'components-switch--disabled');
    const disabled = page.getByRole('switch', { name: 'Locked setting' });
    await expect(disabled).toBeDisabled();
    await expect(disabled).toBeChecked();
  });
});
