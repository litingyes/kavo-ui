import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('ARIA snapshots', () => {
  test.skip(
    ({ browserName }) => browserName !== 'chromium',
    'ARIA snapshots run on Chromium; cross-browser behavior is covered separately.',
  );

  test('dialog accessible tree', async ({ page }) => {
    await gotoStory(page, 'components-dialog--open');
    await expect(page.getByRole('dialog')).toMatchAriaSnapshot(`
      - dialog "Invite teammates":
        - heading "Invite teammates" [level=2]
        - paragraph: Add people to your workspace. You can change their role later.
        - button "Cancel"
        - button "Send invite"
    `);
  });

  test('tabs accessible tree', async ({ page }) => {
    await gotoStory(page, 'components-tabs--underline');
    await expect(page.getByRole('tablist', { name: 'Account sections' })).toMatchAriaSnapshot(`
      - tablist "Account sections":
        - tab "Overview" [selected]
        - tab "Settings"
        - tab "Billing"
    `);
  });

  test('field accessible tree', async ({ page }) => {
    await gotoStory(page, 'components-field--default');
    await expect(page.locator('#storybook-root')).toMatchAriaSnapshot(`
      - text: Display name
      - textbox "Display name":
        - /placeholder: Alex Morgan
    `);
  });
});

test('checkbox group accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-checkbox--group');
  await expect(page.getByRole('group', { name: 'Permissions' })).toMatchAriaSnapshot(`
      - group "Permissions":
        - checkbox "Read" [checked]
        - checkbox "Write"
        - checkbox "Admin"
        - checkbox "All permissions"
    `);
});

test('radio group accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-radiogroup--default');
  await expect(page.getByRole('radiogroup', { name: 'Plan' })).toMatchAriaSnapshot(`
      - radiogroup "Plan":
        - radio "Free" [checked]
        - radio "Pro"
        - radio "Team"
    `);
});

test('toggle group accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-toggle--group');
  await expect(page.getByRole('group', { name: 'Text formatting' })).toMatchAriaSnapshot(`
      - group "Text formatting":
        - button "Bold" [pressed]
        - button "Italic"
        - button "Underline"
    `);
});

test('form accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-form--validation');
  await expect(page.getByRole('form', { name: 'Validation form' })).toMatchAriaSnapshot(`
      - form "Validation form":
        - text: Name
        - textbox "Name"
        - button "Continue"
    `);
});
