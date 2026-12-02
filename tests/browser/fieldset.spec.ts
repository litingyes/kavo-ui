import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Fieldset', () => {
  test('renders a native fieldset named by its legend', async ({ page }) => {
    await gotoStory(page, 'components-fieldset--default');
    const group = page.getByRole('group', { name: 'Notifications' });

    await expect(group).toBeVisible();
    await expect(page.getByLabel('Email')).toBeVisible();
  });

  test('disabled fieldset disables descendants', async ({ page }) => {
    await gotoStory(page, 'components-fieldset--disabled');
    await expect(page.getByRole('group', { name: 'Billing' })).toHaveAttribute('data-disabled');
    await expect(page.getByLabel('Company')).toBeDisabled();
    await expect(page.getByLabel('VAT ID')).toBeDisabled();
  });
});
