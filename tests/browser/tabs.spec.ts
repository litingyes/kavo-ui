import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Tabs', () => {
  test('renders roles and supports automatic arrow activation', async ({ page }) => {
    await gotoStory(page, 'components-tabs--underline');
    const tablist = page.getByRole('tablist', { name: 'Account sections' });
    await expect(tablist).toHaveAttribute('aria-orientation', 'horizontal');

    const overview = page.getByRole('tab', { name: 'Overview' });
    await expect(overview).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('tabpanel')).toContainText('Account overview');

    await overview.focus();
    await page.keyboard.press('ArrowRight');
    const settings = page.getByRole('tab', { name: 'Settings' });
    await expect(settings).toBeFocused();
    await expect(settings).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('tabpanel')).toContainText('Workspace settings');

    await page.keyboard.press('End');
    await expect(page.getByRole('tab', { name: 'Billing' })).toBeFocused();
    await page.keyboard.press('Home');
    await expect(page.getByRole('tab', { name: 'Overview' })).toBeFocused();
  });

  test('manual activation moves focus without selecting until Enter', async ({ page }) => {
    await gotoStory(page, 'components-tabs--manual-activation');
    const overview = page.getByRole('tab', { name: 'Overview' });
    await overview.focus();

    await page.keyboard.press('ArrowRight');
    const settings = page.getByRole('tab', { name: 'Settings' });
    await expect(settings).toBeFocused();
    await expect(overview).toHaveAttribute('aria-selected', 'true');

    await page.keyboard.press('Enter');
    await expect(settings).toHaveAttribute('aria-selected', 'true');
  });

  test('vertical orientation uses up/down', async ({ page }) => {
    await gotoStory(page, 'components-tabs--vertical');
    await expect(page.getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical');

    await page.getByRole('tab', { name: 'Overview' }).focus();
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('tab', { name: 'Settings' })).toBeFocused();
  });

  test('disabled tabs are skipped', async ({ page }) => {
    await gotoStory(page, 'components-tabs--disabled');
    await expect(page.getByRole('tab', { name: 'Settings' })).toBeDisabled();

    await page.getByRole('tab', { name: 'Overview' }).focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('tab', { name: 'Billing' })).toBeFocused();
  });

  test('RTL reverses horizontal arrows', async ({ page }) => {
    await gotoStory(page, 'components-tabs--rtl');
    await page.getByRole('tab', { name: 'Overview' }).focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('tab', { name: 'Billing' })).toBeFocused();
  });

  test('pill variant and controlled selection', async ({ page }) => {
    await gotoStory(page, 'components-tabs--pill');
    await expect(page.getByRole('tablist')).toHaveAttribute('data-variant', 'pill');
    await page.getByRole('tab', { name: 'Billing' }).click();
    await expect(page.getByRole('tab', { name: 'Billing' })).toHaveAttribute(
      'aria-selected',
      'true',
    );

    await gotoStory(page, 'components-tabs--controlled');
    await page.getByRole('tab', { name: 'Billing' }).click();
    await expect(page.getByRole('tab', { name: 'Billing' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(page.getByRole('tabpanel')).toContainText('Selected: billing');
  });
});

test.describe('Tabs indicator', () => {
  test('tracks the active tab and activation direction', async ({ page }) => {
    await gotoStory(page, 'components-tabs--underline');
    const indicator = page.locator('[data-kavo-tabs-indicator]');
    await expect(indicator).toBeVisible();
    await expect
      .poll(() => indicator.evaluate((element) => element.getBoundingClientRect().width))
      .toBeGreaterThan(0);

    const before = await indicator.evaluate((element) =>
      element.style.getPropertyValue('--kavo-tabs-indicator-left'),
    );
    await page.getByRole('tab', { name: 'Settings' }).click();
    await expect(page.locator('[data-kavo-tabs]')).toHaveAttribute(
      'data-activation-direction',
      'forward',
    );
    await expect
      .poll(() =>
        indicator.evaluate((element) =>
          element.style.getPropertyValue('--kavo-tabs-indicator-left'),
        ),
      )
      .not.toBe(before);
  });
});
