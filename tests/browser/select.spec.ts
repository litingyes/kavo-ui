import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Select', () => {
  test('opens, selects and reports the value', async ({ page }) => {
    await gotoStory(page, 'components-select--default');
    const trigger = page.getByRole('combobox', { name: 'Plan' });
    await expect(trigger).toContainText('Free');
    await trigger.click();
    const listbox = page.getByRole('listbox');
    await expect(listbox).toBeVisible();
    await page.getByRole('option', { name: 'Pro' }).click();
    await expect(listbox).toBeHidden();
    await expect(trigger).toContainText('Pro');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  test('keyboard arrows move the active option and Enter selects', async ({ page }) => {
    await gotoStory(page, 'components-select--default');
    const trigger = page.getByRole('combobox', { name: 'Plan' });
    await trigger.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('listbox')).toBeVisible();
    await expect(page.getByRole('option', { name: 'Free' })).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('option', { name: 'Pro' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(trigger).toContainText('Pro');
  });

  test('typeahead moves focus to a matching option', async ({ page }) => {
    await gotoStory(page, 'components-select--default');
    await page.getByRole('combobox', { name: 'Plan' }).click();
    await expect(page.getByRole('option', { name: 'Free' })).toBeFocused();
    await page.keyboard.press('p');
    await expect(page.getByRole('option', { name: 'Pro' })).toBeFocused();
  });

  test('disabled select cannot open', async ({ page }) => {
    await gotoStory(page, 'components-select--disabled');
    await expect(page.getByRole('combobox', { name: 'Plan' })).toBeDisabled();
  });
});

test.describe('Select in a modal dialog', () => {
  test('select.layer: the listbox paints above the dialog and only the listbox dismisses', async ({
    page,
  }) => {
    await gotoStory(page, 'components-select--in-dialog');
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();

    const trigger = page.getByRole('combobox', { name: 'Role' });
    await trigger.click();
    const listbox = page.getByRole('listbox');
    await expect(listbox).toBeVisible();

    const box = await listbox.boundingBox();
    expect(box).not.toBeNull();
    const hit = await page.evaluate(
      ({ x, y }) => {
        const element = document.elementFromPoint(x, y);
        return element?.closest('[role="listbox"]') ? 'listbox' : (element?.tagName ?? 'none');
      },
      { x: (box?.x ?? 0) + (box?.width ?? 0) / 2, y: (box?.y ?? 0) + (box?.height ?? 0) / 2 },
    );
    expect(hit).toBe('listbox');

    await page.getByRole('option', { name: 'Admin' }).click();
    await expect(listbox).toBeHidden();
    await expect(dialog).toBeVisible();
    await expect(trigger).toContainText('Admin');
    await expect(trigger).toBeFocused();

    await trigger.click();
    await expect(listbox).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(listbox).toBeHidden();
    await expect(dialog).toBeVisible();
    await expect(trigger).toBeFocused();
  });
});
