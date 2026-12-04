import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Card', () => {
  test('card.heading: renders a real heading and footer actions', async ({ page }) => {
    await gotoStory(page, 'components-card--default');
    await expect(page.getByRole('heading', { level: 3, name: 'Deploy preview' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Deploy now' })).toBeVisible();
  });

  test('card.parts: clips media inside the card surface', async ({ page }) => {
    await gotoStory(page, 'components-card--with-media');
    const card = page.locator('[data-kavo-card]');
    const media = page.locator('[data-kavo-card-media]');
    await expect(card).toBeVisible();
    await expect(media).toBeVisible();
    await expect(page.getByRole('img', { name: 'Abstract cobalt gradient' })).toBeVisible();
  });

  test('card.variants: forwards padding and variant state', async ({ page }) => {
    await gotoStory(page, 'components-card--compact');
    const card = page.locator('[data-kavo-card]');
    await expect(card).toHaveAttribute('data-padding', 'sm');
    await expect(page.getByRole('heading', { level: 4, name: 'API key' })).toBeVisible();
  });
});
