import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Tooltip', () => {
  test('opens on hover and describes the trigger', async ({ page }) => {
    await gotoStory(page, 'components-tooltip--default');
    const trigger = page.getByRole('button', { name: 'Copy link' });
    await trigger.hover();
    const tooltip = page.getByRole('tooltip');
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveText('Copy the current URL');
    await expect(trigger).toHaveAttribute(
      'aria-describedby',
      (await tooltip.getAttribute('id')) ?? '',
    );
  });

  test('opens on focus and closes on Escape', async ({ page }) => {
    await gotoStory(page, 'components-tooltip--default');
    const trigger = page.getByRole('button', { name: 'Copy link' });
    await trigger.focus();
    await expect(page.getByRole('tooltip')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('tooltip')).toBeHidden();
  });

  test('arrow is decorative', async ({ page }) => {
    await gotoStory(page, 'components-tooltip--with-arrow');
    await page.getByRole('button', { name: 'Keyboard shortcut' }).hover();
    await expect(page.getByRole('tooltip')).toBeVisible();
    await expect(page.locator('[data-kavo-tooltip-arrow]')).toHaveAttribute('aria-hidden', 'true');
  });
});
