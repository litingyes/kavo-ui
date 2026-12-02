import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Checkbox', () => {
  test('toggles with click, label and Space', async ({ page }) => {
    await gotoStory(page, 'components-checkbox--default');
    const checkbox = page.getByRole('checkbox', { name: 'Accept terms and conditions' });

    await expect(checkbox).not.toBeChecked();
    await page.getByText('Accept terms and conditions').click();
    await expect(checkbox).toBeChecked();

    await checkbox.focus();
    await page.keyboard.press('Space');
    await expect(checkbox).not.toBeChecked();
  });

  test('exposes the indeterminate state', async ({ page }) => {
    await gotoStory(page, 'components-checkbox--indeterminate');
    const checkbox = page.getByRole('checkbox', { name: 'Some permissions selected' });

    await expect(checkbox).toHaveJSProperty('indeterminate', true);
    await expect(checkbox.locator('..')).toHaveAttribute('data-state', 'indeterminate');
    await expect(checkbox).not.toBeChecked();
  });

  test('parent checkbox selects and clears the group', async ({ page }) => {
    await gotoStory(page, 'components-checkbox--group');
    const read = page.getByRole('checkbox', { name: 'Read' });
    const write = page.getByRole('checkbox', { name: 'Write' });
    const admin = page.getByRole('checkbox', { name: 'Admin' });
    const all = page.getByRole('checkbox', { name: 'All permissions' });

    await expect(read).toBeChecked();
    await all.click();
    await expect(read).toBeChecked();
    await expect(write).toBeChecked();
    await expect(admin).toBeChecked();

    await all.click();
    await expect(read).not.toBeChecked();
    await expect(write).not.toBeChecked();
    await expect(admin).not.toBeChecked();

    await read.click();
    await expect(all).toHaveJSProperty('indeterminate', true);
  });

  test('disabled checkbox cannot be toggled', async ({ page }) => {
    await gotoStory(page, 'components-checkbox--disabled');
    const checkbox = page.getByRole('checkbox', { name: 'Unavailable option' });

    await expect(checkbox).toBeDisabled();
    await expect(checkbox).toBeChecked();
  });
});
