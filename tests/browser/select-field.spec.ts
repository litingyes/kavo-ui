import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

const story = 'patterns-selectfield--select-field';

test.describe('Select in Field pattern', () => {
  test('select-field.label: the field names the combobox and exposes required state', async ({
    page,
  }) => {
    await gotoStory(page, story);

    const trigger = page.getByRole('combobox', { name: 'Role' });
    await expect(trigger).toBeVisible();
    await expect(trigger).toHaveAttribute('aria-required', 'true');
    await expect(trigger).toContainText('Choose a role');
  });

  test('select-field.validation: an empty submit shows the error and focuses the trigger', async ({
    page,
  }) => {
    await gotoStory(page, story);
    const trigger = page.getByRole('combobox', { name: 'Role' });

    await page.getByRole('button', { name: 'Request access' }).click();

    await expect(page.getByText('Choose a role.')).toBeVisible();
    await expect(trigger).toHaveAttribute('aria-invalid', 'true');
    await expect(trigger).toBeFocused();
  });

  test('select-field.error-clears: choosing a value clears the submit error', async ({ page }) => {
    await gotoStory(page, story);
    const trigger = page.getByRole('combobox', { name: 'Role' });

    await page.getByRole('button', { name: 'Request access' }).click();
    await expect(page.getByText('Choose a role.')).toBeVisible();

    await trigger.click();
    await page.getByRole('option', { name: 'Admin' }).click();

    await expect(page.getByText('Choose a role.')).toBeHidden();
    await expect(trigger).toContainText('Admin');
  });

  test('select-field.form-value: the selected value reaches onFormSubmit', async ({ page }) => {
    await gotoStory(page, story);

    await page.getByRole('combobox', { name: 'Role' }).click();
    await page.getByRole('option', { name: 'Editor' }).click();
    await page.getByRole('button', { name: 'Request access' }).click();

    await expect(page.getByText('Requested role: editor')).toBeVisible();
  });
});
