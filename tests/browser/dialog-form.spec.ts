import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

const story = 'patterns-dialogform--dialog-form';

test.describe('Dialog Form pattern', () => {
  test('dialog-form.focus: opening focuses the first field and closing restores the trigger', async ({
    page,
  }) => {
    await gotoStory(page, story);
    const trigger = page.getByRole('button', { name: 'Invite member' });

    await trigger.click();
    const dialog = page.getByRole('dialog', { name: 'Invite member' });
    await expect(dialog).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Name' })).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test('dialog-form.validation: an invalid submit keeps the dialog open and focuses the first error', async ({
    page,
  }) => {
    await gotoStory(page, story);
    await page.getByRole('button', { name: 'Invite member' }).click();

    const dialog = page.getByRole('dialog', { name: 'Invite member' });
    await dialog.getByRole('button', { name: 'Send invite' }).click();

    await expect(dialog.getByText('Name is required.')).toBeVisible();
    await expect(dialog.getByText('Enter a valid email.')).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Name' })).toBeFocused();
    await expect(dialog).toBeVisible();
  });

  test('dialog-form.submit: a valid submit closes the dialog and reports success', async ({
    page,
  }) => {
    await gotoStory(page, story);
    const trigger = page.getByRole('button', { name: 'Invite member' });
    await trigger.click();

    const dialog = page.getByRole('dialog', { name: 'Invite member' });
    await dialog.getByRole('textbox', { name: 'Name' }).fill('Mary Jackson');
    await dialog.getByRole('textbox', { name: 'Email' }).fill('mary@example.com');
    await dialog.getByRole('button', { name: 'Send invite' }).click();

    await expect(dialog).toBeHidden();
    await expect(page.getByText('Invitation sent to mary@example.com.')).toBeVisible();
    await expect(trigger).toBeFocused();
  });

  test('dialog-form.cancel: Cancel closes without submitting and restores the trigger', async ({
    page,
  }) => {
    await gotoStory(page, story);
    const trigger = page.getByRole('button', { name: 'Invite member' });

    await trigger.click();
    const dialog = page.getByRole('dialog', { name: 'Invite member' });
    await dialog.getByRole('textbox', { name: 'Name' }).fill('Mary Jackson');
    await dialog.getByRole('button', { name: 'Cancel' }).click();

    await expect(dialog).toBeHidden();
    await expect(page.getByText(/Invitation sent/u)).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });
});
