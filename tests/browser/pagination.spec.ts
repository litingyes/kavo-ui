import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Pagination', () => {
  test('pagination.nav: names the landmark and exposes page controls', async ({ page }) => {
    await gotoStory(page, 'components-pagination--default');
    const nav = page.getByRole('navigation', { name: 'Search results pages' });
    await expect(nav).toBeVisible();
    await expect(nav.getByRole('listitem')).toHaveCount(7);
    await expect(nav.getByRole('button', { name: 'Previous page' })).toBeVisible();
  });

  test('pagination.current: uses a non-focusable current-page marker', async ({ page }) => {
    await gotoStory(page, 'components-pagination--default');
    const current = page.getByText('2', { exact: true });
    await expect(current).toHaveAttribute('aria-current', 'page');
    await expect(current).toHaveAttribute('data-current');
    expect(await current.evaluate((element) => element.tagName)).toBe('SPAN');
  });

  test('pagination.links: renders anchors for URL-backed pages', async ({ page }) => {
    await gotoStory(page, 'components-pagination--links');
    await expect(page.getByRole('link', { name: '3' })).toHaveAttribute('href', '?page=3');
    await expect(page.getByRole('link', { name: 'Next page' })).toHaveAttribute('href', '?page=3');
  });

  test('pagination.disabled: disables previous on the first page', async ({ page }) => {
    await gotoStory(page, 'components-pagination--previous-next');
    const previous = page.getByRole('button', { name: 'Previous page' });
    await expect(previous).toBeDisabled();
    await expect(previous).toHaveAttribute('data-disabled');
  });

  test('pagination.ellipsis: hides the overflow marker from assistive technology', async ({
    page,
  }) => {
    await gotoStory(page, 'components-pagination--ellipsis');
    const ellipsis = page.locator('[data-kavo-pagination-ellipsis]');
    await expect(ellipsis).toHaveAttribute('aria-hidden', 'true');
    await expect(ellipsis).toHaveText('…');
  });

  test('pagination.sizes: forwards the size to every navigation', async ({ page }) => {
    await gotoStory(page, 'components-pagination--sizes');
    await expect(page.locator('[data-kavo-pagination][data-size="sm"]')).toBeVisible();
    await expect(page.locator('[data-kavo-pagination][data-size="lg"]')).toBeVisible();
  });
});
