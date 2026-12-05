import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

const story = 'patterns-datatable--data-table';

test.describe('Data Table pattern', () => {
  test('data-table.filter: filters rows and keeps focus in the input', async ({ page }) => {
    await gotoStory(page, story);
    const filter = page.getByLabel('Filter members');
    await filter.fill('ada');
    await expect(page.getByRole('status')).toHaveText(/Showing 1.1 of 1 members/u);
    await expect(page.getByRole('row')).toHaveCount(3);
    await expect(filter).toBeFocused();
  });

  test('data-table.focus: filtering does not move focus', async ({ page }) => {
    await gotoStory(page, story);
    const filter = page.getByLabel('Filter members');
    await filter.focus();
    await filter.pressSequentially('grace');
    await expect(filter).toBeFocused();
  });

  test('data-table.sort: sorts the filtered rows and updates aria-sort', async ({ page }) => {
    await gotoStory(page, story);
    const filter = page.getByLabel('Filter members');
    await filter.fill('engineer');
    const table = page.getByRole('table', { name: 'Team members' });
    const header = table.getByRole('columnheader', { name: 'Name' });
    await expect(header).toHaveAttribute('aria-sort', 'ascending');

    await table.getByRole('button', { name: 'Name' }).click();
    await expect(header).toHaveAttribute('aria-sort', 'descending');
    await expect(table.getByRole('row').nth(1).getByRole('cell').nth(1)).toHaveText(
      'Radia Perlman',
    );
  });

  test('data-table.pagination: pages through the filtered set', async ({ page }) => {
    await gotoStory(page, story);
    const pagination = page.getByRole('navigation', { name: 'Team members pages' });
    await expect(pagination.getByText('1', { exact: true })).toHaveAttribute(
      'aria-current',
      'page',
    );

    await pagination.getByRole('button', { name: 'Next page' }).click();
    await expect(pagination.getByText('2', { exact: true })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await expect(page.getByRole('row')).toHaveCount(7);
  });

  test('data-table.selection: selects the current page and reports the count', async ({ page }) => {
    await gotoStory(page, story);
    const selectAll = page.getByRole('checkbox', {
      name: 'Select all members on this page',
    });
    await selectAll.check();
    await expect(page.getByRole('table').getByText('5 selected', { exact: true })).toBeVisible();
    await expect(page.locator('[data-kavo-table-row][data-state="selected"]')).toHaveCount(5);

    await selectAll.uncheck();
    await expect(page.getByRole('table').getByText('0 selected', { exact: true })).toBeVisible();
  });

  test('data-table.selection-persist: selection survives paging and filtering', async ({
    page,
  }) => {
    await gotoStory(page, story);
    const selectAll = page.getByRole('checkbox', {
      name: 'Select all members on this page',
    });
    const ada = page.getByRole('checkbox', { name: 'Select Ada Lovelace' });
    const filter = page.getByLabel('Filter members');

    await ada.check();
    await expect(page.getByRole('status')).toHaveText(/1 selected/u);

    await page.getByRole('button', { name: 'Next page' }).click();
    await selectAll.check();
    await expect(page.getByRole('status')).toHaveText(/6 selected/u);

    // Filtering narrows the visible rows but keeps the selection total.
    await filter.fill('ada');
    await expect(ada).toBeChecked();
    await expect(page.getByRole('status')).toHaveText(/6 selected/u);

    await filter.fill('');
    await expect(ada).toBeChecked();
    await expect(selectAll).toBeChecked({ indeterminate: true });

    // The header is indeterminate here, so the first click selects the
    // visible page; the second clears it. Neither touches page-two rows.
    await selectAll.click();
    await expect(page.getByRole('status')).toHaveText(/10 selected/u);
    await selectAll.click();
    await expect(page.getByRole('status')).toHaveText(/5 selected/u);
    await expect(ada).not.toBeChecked();

    await page.getByRole('button', { name: 'Next page' }).click();
    await expect(selectAll).toBeChecked();
    await expect(page.getByRole('status')).toHaveText(/5 selected/u);
  });

  test('data-table.empty: shows the empty state and clears the filter', async ({ page }) => {
    await gotoStory(page, story);
    const filter = page.getByLabel('Filter members');
    await filter.fill('no such member');

    await expect(page.getByRole('heading', { name: /No members match/u })).toBeVisible();
    await expect(page.getByRole('table')).toHaveCount(0);
    await expect(page.getByRole('navigation', { name: 'Team members pages' })).toHaveCount(0);

    await page.getByRole('button', { name: 'Clear filter' }).click();
    await expect(page.getByRole('table', { name: 'Team members' })).toBeVisible();
    await expect(filter).toHaveValue('');
  });
});
