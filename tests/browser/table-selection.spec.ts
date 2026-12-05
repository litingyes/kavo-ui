import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

const story = 'patterns-tableselection--table-selection';

test.describe('Table Selection pattern', () => {
  test('table-selection.row-labels: every row checkbox names its row', async ({ page }) => {
    await gotoStory(page, story);

    await expect(page.getByRole('checkbox', { name: 'Select Ada Lovelace' })).toBeVisible();
    await expect(page.getByRole('checkbox', { name: 'Select Grace Hopper' })).toBeVisible();
    await expect(page.getByRole('checkbox', { name: 'Select Alan Turing' })).toBeVisible();
  });

  test('table-selection.page-scope: the header selects and clears the visible page', async ({
    page,
  }) => {
    await gotoStory(page, story);
    const selectAll = page.getByRole('checkbox', { name: 'Select all members on this page' });

    await selectAll.check();
    await expect(page.getByRole('checkbox', { name: 'Select Ada Lovelace' })).toBeChecked();
    await expect(page.getByRole('checkbox', { name: 'Select Grace Hopper' })).toBeChecked();
    await expect(page.getByRole('checkbox', { name: 'Select Alan Turing' })).toBeChecked();
    await expect(page.getByRole('status')).toHaveText('3 selected');

    await selectAll.uncheck();
    await expect(page.getByRole('checkbox', { name: 'Select Ada Lovelace' })).not.toBeChecked();
    await expect(page.getByRole('status')).toHaveText('0 selected');
  });

  test('table-selection.batch-disabled: the action is disabled without a selection', async ({
    page,
  }) => {
    await gotoStory(page, story);
    const action = page.getByRole('button', { name: 'Deactivate selected' });

    await expect(action).toBeDisabled();
    await page.getByRole('checkbox', { name: 'Select Ada Lovelace' }).check();
    await expect(action).toBeEnabled();
  });

  test('table-selection.confirm: confirming applies the action and clears the selection', async ({
    page,
  }) => {
    await gotoStory(page, story);
    const action = page.getByRole('button', { name: 'Deactivate selected' });

    await page.getByRole('checkbox', { name: 'Select Ada Lovelace' }).check();
    await page.getByRole('checkbox', { name: 'Select Grace Hopper' }).check();
    await action.click();

    const dialog = page.getByRole('alertdialog', { name: 'Deactivate members?' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText('2 selected members will be marked Inactive.')).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Cancel' })).toBeFocused();

    await dialog.getByRole('button', { name: 'Deactivate' }).click();

    await expect(dialog).toBeHidden();
    await expect(
      page.getByRole('row', { name: /Ada Lovelace/u }).getByText('Inactive'),
    ).toBeVisible();
    await expect(
      page.getByRole('row', { name: /Grace Hopper/u }).getByText('Inactive'),
    ).toBeVisible();
    await expect(page.getByRole('row', { name: /Alan Turing/u }).getByText('Active')).toBeVisible();
    await expect(page.getByRole('status')).toHaveText('0 selected');
    await expect(action).toBeDisabled();
  });

  test('table-selection.cancel: cancelling leaves rows and selection unchanged', async ({
    page,
  }) => {
    await gotoStory(page, story);
    const action = page.getByRole('button', { name: 'Deactivate selected' });

    await page.getByRole('checkbox', { name: 'Select Ada Lovelace' }).check();
    await action.click();

    const dialog = page.getByRole('alertdialog', { name: 'Deactivate members?' });
    await dialog.getByRole('button', { name: 'Cancel' }).click();

    await expect(dialog).toBeHidden();
    await expect(
      page.getByRole('row', { name: /Ada Lovelace/u }).getByText('Active'),
    ).toBeVisible();
    await expect(page.getByRole('status')).toHaveText('1 selected');
    await expect(action).toBeEnabled();
  });
});
