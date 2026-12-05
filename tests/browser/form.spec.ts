import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Form', () => {
  test('blocks invalid submit, focuses the field and shows the error', async ({ page }) => {
    await gotoStory(page, 'components-form--validation');
    const input = page.getByLabel('Name');

    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(input).toBeFocused();
    await expect(page.getByRole('alert')).toHaveText('Name is required.');
    await expect(input).toHaveAttribute('aria-invalid', 'true');

    await input.fill('Ada Lovelace');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByRole('alert')).toBeHidden();
  });

  test('submits FormData values after validation', async ({ page }) => {
    await gotoStory(page, 'components-form--default');
    await page.getByLabel('Name').fill('Ada Lovelace');
    await page.getByLabel('Email').fill('ada@example.com');
    await page.getByRole('button', { name: 'Save profile' }).click();

    const output = page.locator('#storybook-root pre');
    await expect(output).toContainText('"name":"Ada Lovelace"');
    await expect(output).toContainText('"email":"ada@example.com"');
  });

  test('form.no-validate: custom errors replace native constraint validation', async ({ page }) => {
    await gotoStory(page, 'components-form--native-validation');
    const form = page.getByRole('form', { name: 'Native validation' });
    await expect(form).toHaveAttribute('novalidate');

    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByRole('alert')).toHaveText('Enter a valid email.');
    await expect(page.getByLabel('Email')).toBeFocused();

    await page.getByLabel('Email').fill('ada@example.com');
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByRole('alert')).toBeHidden();
  });

  test('server errors mark the form invalid and are rendered by the field', async ({ page }) => {
    await gotoStory(page, 'components-form--server-errors');
    const form = page.getByRole('form', { name: 'Server errors' });
    await expect(form).toHaveAttribute('data-invalid');
    await expect(page.getByRole('alert')).toHaveText('This email is already in use.');
  });
});
