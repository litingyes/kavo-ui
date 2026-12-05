import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('AlertDialog', () => {
  test('open story exposes role, name and description', async ({ page }) => {
    await gotoStory(page, 'components-alertdialog--open');
    const dialog = page.getByRole('alertdialog', { name: 'Delete project?' });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('aria-modal', 'true');
    await expect(dialog).toHaveAccessibleDescription(
      'This permanently removes every file in the project. This action cannot be undone.',
    );
  });

  test('outside press does not dismiss, Cancel and Escape do', async ({ page }) => {
    await gotoStory(page, 'components-alertdialog--default');
    await page.getByRole('button', { name: 'Delete project' }).click();
    const dialog = page.getByRole('alertdialog');
    await expect(dialog).toBeVisible();

    await page.mouse.click(4, 4);
    await expect(dialog).toBeVisible();

    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(dialog).toBeHidden();

    await page.getByRole('button', { name: 'Delete project' }).click();
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('alert-dialog.size: the large size follows the dialog width token', async ({ page }) => {
    await gotoStory(page, 'components-alertdialog--large');
    const dialog = page.getByRole('alertdialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('data-size', 'lg');

    const width = await dialog.evaluate((element) => getComputedStyle(element).width);
    const expected = await page.evaluate(() => {
      const probe = document.createElement('div');
      probe.style.position = 'absolute';
      probe.style.visibility = 'hidden';
      probe.style.width =
        'min(var(--kavo-dialog-width-lg), calc(100vw - 2 * var(--kavo-dialog-mobile-margin)))';
      document.body.append(probe);
      const value = getComputedStyle(probe).width;
      probe.remove();
      return value;
    });
    expect(width).toBe(expected);
  });
});
