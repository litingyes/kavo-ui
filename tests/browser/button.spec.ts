import { expect, test } from '@playwright/test';
import { gotoStory, pressTab } from './utils';

test.describe('Button', () => {
  test('renders the primary variant', async ({ page }) => {
    await gotoStory(page, 'components-button--primary');
    await expect(page.getByRole('button', { name: 'Save changes' })).toBeVisible();
  });

  test('loading is disabled and marked busy', async ({ page }) => {
    await gotoStory(page, 'components-button--loading');
    const button = page.getByRole('button', { name: 'Saving…' });
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute('aria-busy', 'true');
  });

  test('disabled state is native', async ({ page }) => {
    await gotoStory(page, 'components-button--disabled');
    await expect(page.getByRole('button', { name: 'Unavailable' })).toBeDisabled();
  });

  test('keyboard focus renders a visible focus ring', async ({ page, browserName, isMobile }) => {
    test.skip(isMobile, 'Mobile browsers do not expose desktop Tab focus.');
    await gotoStory(page, 'components-button--primary');
    await pressTab(page, browserName);
    const button = page.getByRole('button', { name: 'Save changes' });
    await expect(button).toBeFocused();

    const focusStyles = await button.evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        outlineStyle: style.outlineStyle,
        outlineWidth: style.outlineWidth,
      };
    });
    expect(focusStyles.outlineStyle).not.toBe('none');
    expect(Number.parseFloat(focusStyles.outlineWidth)).toBeGreaterThan(0);
  });
});

test.describe('Button focusable disabled', () => {
  test('stays focusable with aria-disabled and does not activate', async ({ page }) => {
    await gotoStory(page, 'components-button--focusable-disabled');
    const button = page.getByRole('button', { name: 'Save changes' });
    await expect(button).not.toHaveAttribute('disabled');
    await expect(button).toHaveAttribute('aria-disabled', 'true');

    await button.focus();
    await expect(button).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(button).toHaveAttribute('aria-disabled', 'true');
  });
});
