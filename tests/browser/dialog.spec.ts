import { expect, test } from '@playwright/test';
import { gotoStory, isInsideDialog, isStoryRootInert, pressTab } from './utils';

test.describe('Dialog', () => {
  test('opens with focus management, inert background and scroll lock', async ({ page }) => {
    await gotoStory(page, 'components-dialog--default');
    const trigger = page.getByRole('button', { name: 'Open dialog' });
    await trigger.click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('aria-modal', 'true');
    await expect(dialog).toHaveAccessibleName('Invite teammates');
    await expect(page.getByRole('button', { name: 'Cancel' })).toBeFocused();
    expect(await isInsideDialog(page)).toBe(true);
    expect(await isStoryRootInert(page)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe('hidden');

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe('');
  });

  test('traps focus inside the dialog', async ({ page, browserName, isMobile }) => {
    test.skip(isMobile, 'Mobile Safari does not expose button focus through Tab.');

    await gotoStory(page, 'components-dialog--default');
    await page.getByRole('button', { name: 'Open dialog' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cancel' })).toBeFocused();

    await pressTab(page, browserName);
    await expect(page.getByRole('button', { name: 'Send invite' })).toBeFocused();
    await pressTab(page, browserName);
    await expect(page.getByRole('button', { name: 'Cancel' })).toBeFocused();
    await pressTab(page, browserName, true);
    await expect(page.getByRole('button', { name: 'Send invite' })).toBeFocused();
  });

  test('defaultOpen story is already modal', async ({ page }) => {
    await gotoStory(page, 'components-dialog--open');
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('aria-modal', 'true');
    await expect(page.getByRole('button', { name: 'Cancel' })).toBeFocused();
  });

  // confirmation.initial-focus-cancel
  // confirmation.no-outside-dismiss
  // confirmation.description-required
  test('confirmation uses alertdialog, focuses Cancel and ignores outside press', async ({
    page,
  }) => {
    await gotoStory(page, 'components-dialog--confirmation');
    const dialog = page.getByRole('alertdialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleName('Delete project?');
    await expect(dialog).toHaveAccessibleDescription(/permanently deletes the project/iu);
    await expect(dialog.getByRole('button', { name: 'Cancel' })).toBeFocused();

    await page.mouse.click(4, 4);
    await expect(dialog).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('confirmation.explicit-action: destructive action requires an explicit click', async ({
    page,
  }) => {
    await gotoStory(page, 'components-dialog--confirmation');
    const dialog = page.getByRole('alertdialog');
    const destructive = dialog.getByRole('button', { name: 'Delete project' });

    await expect(dialog).toBeVisible();
    await expect(destructive).toHaveJSProperty('tagName', 'BUTTON');

    await destructive.click();
    await expect(dialog).toBeHidden();
  });

  test('nested dialogs only dismiss the top layer', async ({ page }) => {
    await gotoStory(page, 'components-dialog--nested');
    const outer = page.getByRole('dialog', { name: 'Project settings' });
    await expect(outer).toBeVisible();

    await outer.getByRole('button', { name: 'Archive project' }).click();
    const inner = page.getByRole('alertdialog', { name: 'Archive project?' });
    await expect(inner).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(inner).toBeHidden();
    await expect(outer).toBeVisible();
    await expect(outer.getByRole('button', { name: 'Archive project' })).toBeFocused();
  });

  test('long content scrolls inside the dialog', async ({ page }) => {
    await gotoStory(page, 'components-dialog--long-content');
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();

    const scrollable = await dialog.evaluate(
      (element) => element.scrollHeight > element.clientHeight,
    );
    expect(scrollable).toBe(true);
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe('hidden');
  });

  test('form inside the dialog keeps label association', async ({ page }) => {
    await gotoStory(page, 'components-dialog--form');
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByLabel('Display name')).toBeVisible();
    await expect(dialog.getByLabel('Email')).toBeVisible();
  });
});

test.describe('Dialog viewport', () => {
  test('renders the dialog inside the viewport part', async ({ page }) => {
    await gotoStory(page, 'components-dialog--viewport');
    const viewport = page.locator('[data-kavo-dialog-viewport]');
    await expect(viewport).toBeVisible();
    await expect(viewport.getByRole('dialog', { name: 'Viewport dialog' })).toBeVisible();
  });
});
