import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('NumberField', () => {
  test('exposes a spinbutton and steps with the buttons', async ({ page }) => {
    await gotoStory(page, 'components-numberfield--default');
    const input = page.getByRole('spinbutton', { name: 'Quantity' });
    await expect(input).toHaveAttribute('aria-valuenow', '5');

    await page.getByRole('button', { name: 'Increase' }).click();
    await expect(input).toHaveAttribute('aria-valuenow', '6');
    await page.getByRole('button', { name: 'Decrease' }).click();
    await expect(input).toHaveAttribute('aria-valuenow', '5');
  });

  test('keyboard steps and bounds disable buttons', async ({ page }) => {
    await gotoStory(page, 'components-numberfield--bounds');
    const input = page.getByRole('spinbutton', { name: 'Quantity' });
    await expect(input).toHaveAttribute('aria-valuenow', '10');
    await expect(page.getByRole('button', { name: 'Increase' })).toBeDisabled();

    await input.focus();
    await page.keyboard.press('ArrowDown');
    await expect(input).toHaveAttribute('aria-valuenow', '9');
    await expect(page.getByRole('button', { name: 'Increase' })).not.toBeDisabled();
  });

  test('typing commits on blur', async ({ page }) => {
    await gotoStory(page, 'components-numberfield--default');
    const input = page.getByRole('spinbutton', { name: 'Quantity' });
    await input.fill('8');
    await input.blur();
    await expect(input).toHaveAttribute('aria-valuenow', '8');
  });

  test('disabled field disables the input', async ({ page }) => {
    await gotoStory(page, 'components-numberfield--disabled');
    await expect(page.getByRole('spinbutton', { name: 'Quantity' })).toBeDisabled();
  });
});
