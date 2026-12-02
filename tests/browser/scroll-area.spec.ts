import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('ScrollArea', () => {
  test('renders a custom scrollbar over a keyboard focusable viewport', async ({ page }) => {
    await gotoStory(page, 'components-scrollarea--default');
    const viewport = page.locator('[data-kavo-scroll-area-viewport]');
    await expect(viewport).toHaveAttribute('tabindex', '0');
    const scrollbar = page.locator('[data-kavo-scroll-area-scrollbar]');
    await expect(scrollbar).toHaveAttribute('aria-hidden', 'true');
    await expect(scrollbar).toBeVisible();
  });

  test('scroll position updates the thumb offset', async ({ page }) => {
    await gotoStory(page, 'components-scrollarea--default');
    const viewport = page.locator('[data-kavo-scroll-area-viewport]');
    const thumb = page.locator('[data-kavo-scroll-area-thumb]');
    const before = await thumb.evaluate((element) => element.style.insetBlockStart);
    await viewport.evaluate((element) => {
      element.scrollTop = 200;
      element.dispatchEvent(new Event('scroll', { bubbles: true }));
    });
    await expect
      .poll(() => thumb.evaluate((element) => element.style.insetBlockStart))
      .not.toBe(before);
  });

  test('keyboard scrolling works from the viewport', async ({ page }) => {
    await gotoStory(page, 'components-scrollarea--default');
    const viewport = page.locator('[data-kavo-scroll-area-viewport]');
    await viewport.focus();
    await page.keyboard.press('PageDown');
    await expect.poll(() => viewport.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
  });

  test('horizontal story renders a horizontal scrollbar', async ({ page }) => {
    await gotoStory(page, 'components-scrollarea--horizontal');
    await expect(page.locator('[data-kavo-scroll-area-scrollbar]')).toHaveAttribute(
      'data-orientation',
      'horizontal',
    );
  });
});
