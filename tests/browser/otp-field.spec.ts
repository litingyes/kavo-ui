import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('OTPField', () => {
  test('accepts only digits and enforces the length', async ({ page }) => {
    await gotoStory(page, 'components-otpfield--default');
    const input = page.getByRole('textbox', { name: 'Verification code' });
    await input.fill('12a34');
    await expect(input).toHaveValue('1234');
    await input.fill('12345678');
    await expect(input).toHaveValue('123456');
  });

  test('filled story exposes the six digit code', async ({ page }) => {
    await gotoStory(page, 'components-otpfield--filled');
    const input = page.getByRole('textbox', { name: 'Verification code' });
    await expect(input).toHaveValue('123456');
    await expect(input).toHaveAttribute('autocomplete', 'one-time-code');
  });

  test('disabled story disables the input', async ({ page }) => {
    await gotoStory(page, 'components-otpfield--disabled');
    await expect(page.getByRole('textbox', { name: 'Verification code' })).toBeDisabled();
  });
});
