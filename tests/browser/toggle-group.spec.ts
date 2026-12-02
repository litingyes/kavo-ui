import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Toggle and ToggleGroup', () => {
  test('standalone toggle exposes aria-pressed', async ({ page }) => {
    await gotoStory(page, 'components-toggle--default');
    const toggle = page.getByRole('button', { name: 'Bold' });

    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  });

  test('single-selection group replaces the pressed toggle', async ({ page }) => {
    await gotoStory(page, 'components-toggle--group');
    const bold = page.getByRole('button', { name: 'Bold' });
    const italic = page.getByRole('button', { name: 'Italic' });

    await expect(bold).toHaveAttribute('aria-pressed', 'true');
    await italic.click();
    await expect(italic).toHaveAttribute('aria-pressed', 'true');
    await expect(bold).toHaveAttribute('aria-pressed', 'false');
  });

  test('multiple mode toggles values independently', async ({ page }) => {
    await gotoStory(page, 'components-toggle--multiple');
    const bold = page.getByRole('button', { name: 'Bold' });
    const italic = page.getByRole('button', { name: 'Italic' });
    const underline = page.getByRole('button', { name: 'Underline' });

    await expect(bold).toHaveAttribute('aria-pressed', 'true');
    await expect(italic).toHaveAttribute('aria-pressed', 'true');
    await underline.click();
    await expect(underline).toHaveAttribute('aria-pressed', 'true');

    await bold.click();
    await expect(bold).toHaveAttribute('aria-pressed', 'false');
    await expect(italic).toHaveAttribute('aria-pressed', 'true');
  });

  test('arrow keys move focus without pressing', async ({ page }) => {
    await gotoStory(page, 'components-toggle--group');
    const bold = page.getByRole('button', { name: 'Bold' });
    const italic = page.getByRole('button', { name: 'Italic' });

    await bold.focus();
    await page.keyboard.press('ArrowRight');
    await expect(italic).toBeFocused();
    await expect(italic).toHaveAttribute('aria-pressed', 'false');
  });

  test('disabled group cannot change', async ({ page }) => {
    await gotoStory(page, 'components-toggle--disabled');
    await expect(page.getByRole('button', { name: 'Bold' })).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Italic' })).toBeDisabled();
  });
});
