import { expect, test } from '@playwright/test';
import { gotoStory, pageOverflow } from './utils';

test.describe('Adaptation and preferences', () => {
  test('320px reflow does not create horizontal page overflow', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });

    await gotoStory(page, 'components-tabs--underline');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-field--invalid');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-checkbox--group');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-toggle--group');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-form--validation');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-collapsible--open');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-accordion--default');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-toolbar--default');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-alertdialog--open');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-slider--default');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-numberfield--default');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-otpfield--default');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-scrollarea--default');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-popover--open');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-tooltip--open');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-previewcard--open');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-select--open');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-menu--open');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-menu--submenu-open');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-combobox--open');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-navigationmenu--open');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-toast--open');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-drawer--open');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-card--default');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-empty--default');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-table--default');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-pagination--default');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-breadcrumb--default');
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);

    await gotoStory(page, 'components-dialog--open');
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const box = await dialog.boundingBox();
    expect(box?.width ?? 0).toBeLessThanOrEqual(320);
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);
  });

  test('200% text size remains reflowable', async ({ page }) => {
    await page.setViewportSize({ width: 640, height: 640 });
    await gotoStory(page, 'components-tabs--underline');
    await page.evaluate(() => {
      document.documentElement.style.fontSize = '200%';
    });
    expect(await pageOverflow(page)).toBeLessThanOrEqual(1);
  });

  test('RTL tabs follow visual direction', async ({ page }) => {
    await gotoStory(page, 'components-tabs--rtl');
    await page.getByRole('tab', { name: 'Overview' }).focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('tab', { name: 'Billing' })).toBeFocused();
  });

  test('reduced motion still closes dialogs and restores scroll', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await gotoStory(page, 'components-dialog--open');
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe('');
  });

  test('forced colors keeps controls visible and focusable', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'forced-colors emulation is Chromium-only.');
    await page.emulateMedia({ forcedColors: 'active' });
    await gotoStory(page, 'components-button--primary');

    const button = page.getByRole('button', { name: 'Save changes' });
    await expect(button).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(button).toBeFocused();

    const outline = await button.evaluate((element) => getComputedStyle(element).outlineStyle);
    expect(outline).not.toBe('none');
  });

  test('forced colors keeps table and skeleton placeholders visible', async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== 'chromium', 'forced-colors emulation is Chromium-only.');
    await page.emulateMedia({ forcedColors: 'active' });

    await gotoStory(page, 'components-table--default');
    await expect(page.getByRole('table')).toBeVisible();

    await gotoStory(page, 'components-skeleton--text');
    await expect(page.locator('[data-kavo-skeleton]').first()).toBeVisible();
  });
});
