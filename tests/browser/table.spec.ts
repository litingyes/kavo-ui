import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Table', () => {
  test('table.native-semantics: keeps native table roles and a named caption', async ({ page }) => {
    await gotoStory(page, 'components-table--default');
    const table = page.getByRole('table', { name: 'Team members' });
    await expect(table).toBeVisible();
    await expect(table.getByRole('columnheader')).toHaveCount(3);
    await expect(table.getByRole('cell', { name: 'Ada Lovelace' })).toBeVisible();
    await expect(table.getByRole('row')).toHaveCount(6);
  });

  test('table.viewport: exposes a focusable, named scroll region', async ({ page }) => {
    await gotoStory(page, 'components-table--default');
    const region = page.getByRole('region', { name: 'Team members' });
    await expect(region).toBeVisible();
    await expect(region).toHaveAttribute('tabindex', '0');
    await region.focus();
    await expect(region).toBeFocused();
  });

  test('table.sort: updates aria-sort and reorders rows', async ({ page }) => {
    await gotoStory(page, 'components-table--sortable');
    const table = page.getByRole('table');
    const header = table.getByRole('columnheader', { name: 'Name' });
    await expect(header).toHaveAttribute('aria-sort', 'ascending');
    await expect(table.getByRole('row').nth(1).getByRole('cell').first()).toHaveText(
      'Ada Lovelace',
    );

    await table.getByRole('button', { name: 'Name' }).click();
    await expect(header).toHaveAttribute('aria-sort', 'descending');
    await expect(table.getByRole('row').nth(1).getByRole('cell').first()).toHaveText(
      'Katherine Johnson',
    );
  });

  test('table.sort-keyboard: native button sorts with Enter', async ({ page }) => {
    await gotoStory(page, 'components-table--sortable');
    const table = page.getByRole('table');
    const button = table.getByRole('button', { name: 'Name' });
    await button.focus();
    await page.keyboard.press('Enter');
    await expect(table.getByRole('columnheader', { name: 'Name' })).toHaveAttribute(
      'aria-sort',
      'descending',
    );
  });

  test('table.density: applies the dense cell padding', async ({ page }) => {
    await gotoStory(page, 'components-table--dense');
    const table = page.locator('[data-kavo-table]');
    await expect(table).toHaveAttribute('data-density', 'sm');
    const padding = await page
      .locator('[data-kavo-table-cell]')
      .first()
      .evaluate((element) => getComputedStyle(element).paddingBlockStart);
    expect(padding).toBe('8px');
  });

  test('table.sticky-header: keeps the header sticky in the viewport', async ({ page }) => {
    await gotoStory(page, 'components-table--sticky-header');
    const position = await page
      .locator('[data-kavo-table-head]')
      .first()
      .evaluate((element) => getComputedStyle(element).position);
    expect(position).toBe('sticky');
  });

  test('table.selection: marks selected rows visually without aria-selected', async ({ page }) => {
    await gotoStory(page, 'components-table--selected');
    const selected = page.locator('[data-kavo-table-row][data-state="selected"]');
    await expect(selected).toHaveCount(1);
    await expect(selected).not.toHaveAttribute('aria-selected');
  });

  test('table.caption: names the table and keeps the empty state readable', async ({ page }) => {
    await gotoStory(page, 'components-table--empty-state');
    await expect(page.getByRole('table', { name: 'Archived projects' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'No archived projects' })).toBeVisible();
  });
});
