import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Badge', () => {
  test('badge.accessible-text: exposes every variant as readable text', async ({ page }) => {
    await gotoStory(page, 'components-badge--variants');
    await expect(page.getByText('Neutral', { exact: true })).toBeVisible();
    await expect(page.getByText('Info', { exact: true })).toBeVisible();
    await expect(page.getByText('Success', { exact: true })).toBeVisible();
    await expect(page.getByText('Warning', { exact: true })).toBeVisible();
    await expect(page.getByText('Danger', { exact: true })).toBeVisible();
  });

  test('badge.dot: keeps the dot out of the accessibility tree', async ({ page }) => {
    await gotoStory(page, 'components-badge--dot');
    const dots = page.locator('[data-kavo-badge-dot]');
    await expect(dots).toHaveCount(3);
    await expect(dots.first()).toHaveAttribute('aria-hidden', 'true');
    await expect(page.getByText('Operational', { exact: true })).toBeVisible();
  });

  test('badge.variants: forwards size and variant as data attributes', async ({ page }) => {
    await gotoStory(page, 'components-badge--sizes');
    const badges = page.locator('[data-kavo-badge]');
    await expect(badges).toHaveCount(2);
    await expect(badges.first()).toHaveAttribute('data-size', 'sm');
    await expect(badges.nth(1)).toHaveAttribute('data-size', 'md');
  });
});
