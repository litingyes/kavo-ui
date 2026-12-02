import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Collapsible', () => {
  test('opens and closes with the native trigger', async ({ page }) => {
    await gotoStory(page, 'components-collapsible--default');
    const trigger = page.getByRole('button', { name: 'Details' });

    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(page.getByText('Collapsible content', { exact: false })).toBeHidden();

    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('region')).toBeVisible();

    await trigger.press('Space');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  test('open story starts expanded', async ({ page }) => {
    await gotoStory(page, 'components-collapsible--open');
    await expect(page.getByRole('button', { name: 'Details' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await expect(page.getByRole('region')).toBeVisible();
  });

  test('disabled trigger cannot expand', async ({ page }) => {
    await gotoStory(page, 'components-collapsible--disabled');
    const trigger = page.getByRole('button', { name: 'Details' });
    await expect(trigger).toBeDisabled();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});
