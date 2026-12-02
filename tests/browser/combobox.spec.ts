import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Combobox', () => {
  test('filters options and selects with the keyboard', async ({ page }) => {
    await gotoStory(page, 'components-combobox--default');
    const input = page.getByRole('combobox', { name: 'Assignee' });
    await input.fill('gra');
    const listbox = page.getByRole('listbox');
    await expect(listbox).toBeVisible();
    await expect(page.getByRole('option', { name: 'Grace Hopper' })).toBeVisible();
    await expect(page.getByRole('option', { name: 'Ada Lovelace' })).toBeHidden();
    await page.keyboard.press('ArrowDown');
    await expect(input).toHaveAttribute('aria-activedescendant', /.+/u);
    await page.keyboard.press('Enter');
    await expect(input).toHaveValue('Grace Hopper');
    await expect(listbox).toBeHidden();
  });

  test('clicking an option updates the input', async ({ page }) => {
    await gotoStory(page, 'components-combobox--default');
    const input = page.getByRole('combobox', { name: 'Assignee' });
    await input.fill('ada');
    await page.getByRole('option', { name: 'Ada Lovelace' }).click();
    await expect(input).toHaveValue('Ada Lovelace');
  });

  test('open story exposes the listbox relation', async ({ page }) => {
    await gotoStory(page, 'components-combobox--open');
    await expect(page.getByRole('combobox')).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('listbox')).toBeVisible();
  });
});
