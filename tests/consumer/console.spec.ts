import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Kavo console consumer app', () => {
  test('members screen is accessible in light and dark themes', async ({ page }) => {
    await page.goto('/');
    await page.addStyleTag({
      content:
        '*, *::before, *::after { transition: none !important; animation: none !important; }',
    });

    await expect(page.getByRole('heading', { name: 'Kavo Console' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Members' })).toBeVisible();
    await expect(page.getByRole('table')).toBeVisible();

    const light = await new AxeBuilder({ page }).analyze();
    expect(light.violations).toEqual([]);

    await page.getByRole('switch', { name: 'Dark theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-kavo-theme', 'dark');

    const dark = await new AxeBuilder({ page }).analyze();
    expect(dark.violations).toEqual([]);
  });

  test('settings screen is accessible', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Settings' }).click();

    await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'Profile' })).toHaveAttribute(
      'aria-selected',
      'true',
    );

    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });

  test('uses the packaged component styles', async ({ page }) => {
    await page.goto('/');

    const button = page.getByRole('button', { name: 'Members' });
    const buttonStyles = await button.evaluate((element) => {
      const style = getComputedStyle(element);
      return { background: style.backgroundColor, outline: style.outlineStyle };
    });
    expect(buttonStyles.background).not.toBe('rgba(0, 0, 0, 0)');
    expect(buttonStyles.outline).toBe('none');

    await page.keyboard.press('Tab');
    const focused = page.locator(':focus');
    const ring = await focused.evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        outlineWidth: Number.parseFloat(style.outlineWidth),
        outlineStyle: style.outlineStyle,
      };
    });
    expect(ring.outlineStyle).not.toBe('none');
    expect(ring.outlineWidth).toBeGreaterThanOrEqual(2);

    const head = page.getByRole('columnheader', { name: 'Member' });
    const headStyles = await head.evaluate((element) => {
      const style = getComputedStyle(element);
      return { borderBottomWidth: style.borderBottomWidth, fontWeight: style.fontWeight };
    });
    expect(headStyles.borderBottomWidth).not.toBe('0px');
    expect(Number(headStyles.fontWeight)).toBeGreaterThanOrEqual(500);

    const bodyBackground = await page.evaluate(
      () => getComputedStyle(document.body).backgroundColor,
    );
    expect(bodyBackground).not.toBe('rgba(0, 0, 0, 0)');
  });

  test('reflows at 320px without horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/');

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
