import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Autocomplete', () => {
  test('filters suggestions while typing', async ({ page }) => {
    await gotoStory(page, 'components-autocomplete--default');
    const input = page.getByRole('combobox', { name: 'Search a city' });
    await input.fill('lis');
    await expect(page.getByRole('option', { name: 'Lisbon' })).toBeVisible();
    await expect(page.getByRole('option', { name: 'Berlin' })).toBeHidden();
  });
});
