import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Accordion', () => {
  test('single mode swaps the open item', async ({ page }) => {
    await gotoStory(page, 'components-accordion--default');
    const one = page.getByRole('button', { name: 'What is Kavo?' });
    const two = page.getByRole('button', { name: 'How do I start?' });

    await expect(one).toHaveAttribute('aria-expanded', 'true');
    await expect(two).toHaveAttribute('aria-expanded', 'false');

    await two.click();
    await expect(one).toHaveAttribute('aria-expanded', 'false');
    await expect(two).toHaveAttribute('aria-expanded', 'true');
  });

  test('multiple mode keeps both panels open', async ({ page }) => {
    await gotoStory(page, 'components-accordion--multiple');
    await expect(page.getByRole('button', { name: 'What is Kavo?' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await expect(page.getByRole('button', { name: 'How do I start?' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
  });

  test('arrow keys move focus and Enter opens', async ({ page }) => {
    await gotoStory(page, 'components-accordion--default');
    const one = page.getByRole('button', { name: 'What is Kavo?' });
    const two = page.getByRole('button', { name: 'How do I start?' });

    await one.focus();
    await page.keyboard.press('ArrowDown');
    await expect(two).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(two).toHaveAttribute('aria-expanded', 'true');
  });

  test('disabled accordion cannot open', async ({ page }) => {
    await gotoStory(page, 'components-accordion--disabled');
    await expect(page.getByRole('button', { name: 'What is Kavo?' })).toBeDisabled();
  });
});
