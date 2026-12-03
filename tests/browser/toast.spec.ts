import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Toast', () => {
  test('shows a toast and dismisses it', async ({ page }) => {
    await gotoStory(page, 'components-toast--default');
    await page.getByRole('button', { name: 'Show toast' }).click();
    const status = page.getByRole('status');
    await expect(status).toBeVisible();
    await expect(status).toContainText('Saved');
    await page.getByRole('button', { name: 'Dismiss notification' }).click();
    await expect(status).toBeHidden();
  });

  test('open story exposes the toast text', async ({ page }) => {
    await gotoStory(page, 'components-toast--open');
    await expect(page.getByRole('status')).toContainText('Your changes were saved.');
  });

  test('manager updates and dedupes by id', async ({ page }) => {
    await gotoStory(page, 'components-toast--manager');
    await page.getByRole('button', { name: 'Show saving toast' }).click();
    const status = page.getByRole('status');
    await expect(status).toContainText('Saving…');

    await page.getByRole('button', { name: 'Complete save' }).click();
    await expect(status).toContainText('Saved');
    await expect(status).toContainText('Changes saved');
    await expect(status).toHaveCount(1);

    await page.getByRole('button', { name: 'Dedupe same id' }).click();
    await expect(status).toContainText('Saved again');
    await expect(status).toContainText('Same id, updated in place');
    await expect(status).toHaveCount(1);
  });

  test('promise moves one toast from loading to success', async ({ page }) => {
    await gotoStory(page, 'components-toast--manager');
    await page.getByRole('button', { name: 'Run promise' }).click();
    const status = page.getByRole('status');
    await expect(status).toContainText('Saving…');
    await expect(status).toContainText('Saved Ada');
    await expect(status).toHaveCount(1);
  });

  test('hover pauses and resumes the auto-dismiss timer', async ({ page }) => {
    await gotoStory(page, 'components-toast--pause');
    await page.clock.install();
    await page.getByRole('button', { name: 'Show timed toast' }).click();
    const status = page.getByRole('status');
    await expect(status).toBeVisible();

    await status.hover();
    await expect(status).toHaveAttribute('data-paused', '');
    await page.clock.fastForward(4000);
    await expect(status).toBeVisible();

    await page.mouse.move(0, 0);
    await expect(status).not.toHaveAttribute('data-paused');
    await page.clock.fastForward(2000);
    await expect(status).toBeHidden();
  });
});
