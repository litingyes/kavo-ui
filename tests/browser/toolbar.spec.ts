import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Toolbar', () => {
  test('exposes a toolbar and roving arrow focus', async ({ page }) => {
    await gotoStory(page, 'components-toolbar--default');
    await expect(page.getByRole('toolbar', { name: 'Text formatting' })).toBeVisible();
    await page.getByRole('button', { name: 'Undo' }).focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('button', { name: 'Redo' })).toBeFocused();
  });

  test('vertical toolbars use aria-orientation and down arrows', async ({ page }) => {
    await gotoStory(page, 'components-toolbar--vertical');
    const toolbar = page.getByRole('toolbar', { name: 'Canvas tools' });
    await expect(toolbar).toHaveAttribute('aria-orientation', 'vertical');

    await page.getByRole('button', { name: 'Select' }).focus();
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('button', { name: 'Move' })).toBeFocused();
  });

  test('input keeps arrow keys for editing', async ({ page }) => {
    await gotoStory(page, 'components-toolbar--default');
    const input = page.getByRole('textbox', { name: 'Search' });
    await input.focus();
    await page.keyboard.press('ArrowLeft');
    await expect(input).toBeFocused();
  });

  test('disabled toolbar disables its items', async ({ page }) => {
    await gotoStory(page, 'components-toolbar--disabled');
    await expect(page.getByRole('button', { name: 'Undo' })).toBeDisabled();
    await expect(page.getByRole('textbox', { name: 'Search' })).toBeDisabled();
  });
});
