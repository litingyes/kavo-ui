import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Breadcrumb', () => {
  test('breadcrumb.nav: exposes a named navigation landmark and ordered trail', async ({
    page,
  }) => {
    await gotoStory(page, 'components-breadcrumb--default');
    const nav = page.getByRole('navigation', { name: 'Breadcrumb' });
    await expect(nav).toBeVisible();
    await expect(nav.getByRole('listitem')).toHaveCount(3);
    await expect(nav.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
  });

  test('breadcrumb.current: marks the current page and keeps it out of the tab order', async ({
    page,
  }) => {
    await gotoStory(page, 'components-breadcrumb--default');
    const current = page.getByText('Project Atlas', { exact: true });
    await expect(current).toHaveAttribute('aria-current', 'page');
    expect(await current.evaluate((element) => element.tagName)).toBe('SPAN');
    await expect(page.getByRole('link', { name: 'Project Atlas' })).toHaveCount(0);
  });

  test('breadcrumb.separator: hides dividers from assistive technology', async ({ page }) => {
    await gotoStory(page, 'components-breadcrumb--default');
    const separators = page.locator('[data-kavo-breadcrumb-separator]');
    await expect(separators).toHaveCount(2);
    await expect(separators.first()).toHaveAttribute('aria-hidden', 'true');
  });

  test('breadcrumb.links: renders ancestors as links and the current page as text', async ({
    page,
  }) => {
    await gotoStory(page, 'components-breadcrumb--default');
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Projects' })).toBeVisible();
    await expect(page.getByText('Project Atlas', { exact: true })).toBeVisible();
  });
});
