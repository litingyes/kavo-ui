import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('RadioGroup', () => {
  test('selects one option and exposes a named radiogroup', async ({ page }) => {
    await gotoStory(page, 'components-radiogroup--default');
    const group = page.getByRole('radiogroup', { name: 'Plan' });

    await expect(group).toBeVisible();
    const free = page.getByRole('radio', { name: 'Free' });
    const pro = page.getByRole('radio', { name: 'Pro' });
    await expect(free).toBeChecked();

    await free.focus();
    await page.keyboard.press('ArrowRight');
    await expect(pro).toBeChecked();
    await expect(free).not.toBeChecked();
    await expect(pro).toBeFocused();
  });

  test('disabled radios are skipped by interaction', async ({ page }) => {
    await gotoStory(page, 'components-radiogroup--disabled');
    await expect(page.getByRole('radio', { name: 'Free' })).toBeDisabled();
    await expect(page.getByRole('radio', { name: 'Pro' })).toBeDisabled();
  });
});
