import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('Field and Input', () => {
  test('invalid field wires the error and aria-invalid', async ({ page }) => {
    await gotoStory(page, 'components-field--invalid');
    const input = page.getByLabel('Email');
    const alert = page.getByRole('alert');

    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(alert).toHaveText('Enter a valid email address.');

    const describedBy = await input.getAttribute('aria-describedby');
    const alertId = await alert.getAttribute('id');
    expect(describedBy).toContain(alertId);
  });

  test('label is associated with the control', async ({ page }) => {
    await gotoStory(page, 'components-field--default');
    const input = page.getByLabel('Display name');
    await expect(input).toBeVisible();
    await expect(input).toHaveAccessibleName('Display name');
  });

  test('field.required-indicator-hidden: the required marker stays out of the label text', async ({
    page,
  }) => {
    await gotoStory(page, 'components-field--required');
    const input = page.getByLabel('Workspace name');
    await expect(input).toHaveAccessibleName('Workspace name');

    const marker = page.locator('.kavo-field-required').first();
    await expect(marker).toHaveAttribute('aria-hidden', 'true');
    expect(await marker.evaluate((element) => element.textContent)).toBe('');
    expect(await marker.evaluate((element) => getComputedStyle(element, '::before').content)).toBe(
      '"*"',
    );
  });

  test('disabled and read-only states use native attributes', async ({ page }) => {
    await gotoStory(page, 'components-field--disabled');
    await expect(page.getByLabel(/Workspace slug/u)).toBeDisabled();

    await gotoStory(page, 'components-input--read-only');
    await expect(page.getByLabel('Read only input')).toHaveAttribute('readonly', '');
  });

  test('input sizes expose data-size', async ({ page }) => {
    await gotoStory(page, 'components-input--sizes');
    await expect(page.getByLabel('Small input')).toHaveAttribute('data-size', 'sm');
    await expect(page.getByLabel('Medium input')).toHaveAttribute('data-size', 'md');
    await expect(page.getByLabel('Large input')).toHaveAttribute('data-size', 'lg');
  });

  test('input inside a field inherits the label', async ({ page }) => {
    await gotoStory(page, 'components-input--with-field');
    await expect(page.getByLabel('Email')).toBeVisible();
  });
});

test.describe('Field validation', () => {
  test('validates on blur and clears when the value becomes valid', async ({ page }) => {
    await gotoStory(page, 'components-field--validation');
    const input = page.getByLabel('Email');

    await input.fill('invalid');
    await input.blur();
    await expect(page.getByRole('alert')).toHaveText('Enter a valid email.');
    await expect(input).toHaveAttribute('aria-invalid', 'true');

    await input.fill('ada@example.com');
    await input.blur();
    await expect(page.getByRole('alert')).toBeHidden();
    await expect(input).not.toHaveAttribute('aria-invalid');
  });
});
