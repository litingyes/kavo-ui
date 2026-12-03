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

test('collapsible accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-collapsible--open');
  await expect(page.getByRole('button', { name: 'Details' })).toMatchAriaSnapshot(`
      - button "Details" [expanded]
    `);
  await expect(page.getByRole('region')).toMatchAriaSnapshot(`
      - region "Details":
        - text: Collapsible content stays in the document when requested and animates with the panel state.
    `);
});

test('accordion accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-accordion--default');
  await expect(page.locator('#storybook-root')).toMatchAriaSnapshot(`
      - heading "What is Kavo?" [level=3]:
        - button "What is Kavo?" [expanded]
      - region "What is Kavo?":
        - text: Kavo is an agent-native design system with executable component knowledge.
      - heading "How do I start?" [level=3]:
        - button "How do I start?"
      - heading "Can I open several panels?" [level=3]:
        - button "Can I open several panels?"
    `);
});

test('avatar accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-avatar--default');
  await expect(page.getByRole('img', { name: 'Ada Lovelace' })).toBeVisible();
});

test('toolbar accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-toolbar--default');
  await expect(page.getByRole('toolbar', { name: 'Text formatting' })).toMatchAriaSnapshot(`
      - toolbar "Text formatting":
        - group "History":
          - button "Undo"
          - button "Redo"
        - separator
        - group "Formatting":
          - button "Bold" [pressed]
          - button "Italic"
          - link "Docs"
        - separator
        - textbox "Search":
          - /placeholder: Search
    `);
});

test('alert dialog accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-alertdialog--open');
  await expect(page.getByRole('alertdialog')).toMatchAriaSnapshot(`
      - alertdialog "Delete project?":
        - heading "Delete project?" [level=2]
        - paragraph: This permanently removes every file in the project. This action cannot be undone.
        - button "Cancel"
        - button "Delete"
    `);
});

test('progress accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-progress--default');
  await expect(page.getByRole('progressbar', { name: 'Uploading files' })).toMatchAriaSnapshot(`
      - progressbar "Uploading files"
    `);
});

test('slider accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-slider--default');
  await expect(page.getByRole('slider', { name: 'Volume' })).toMatchAriaSnapshot(`
      - slider "Volume"
    `);
});

test('number field accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-numberfield--default');
  await expect(page.getByRole('spinbutton', { name: 'Quantity' })).toMatchAriaSnapshot(`
      - spinbutton "Quantity": "5"
    `);
});

test('otp field accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-otpfield--filled');
  await expect(page.getByRole('textbox', { name: 'Verification code' })).toMatchAriaSnapshot(`
      - textbox "Verification code": "123456"
    `);
});

test('popover accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-popover--open');
  await expect(page.getByRole('dialog', { name: 'Filter results' })).toMatchAriaSnapshot(`
      - dialog "Filter results":
        - heading "Filter results" [level=2]
        - paragraph: Choose a status to narrow the list.
    `);
});

test('tooltip accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-tooltip--open');
  await expect(page.getByRole('tooltip')).toMatchAriaSnapshot(`
      - tooltip "Copy the current URL"
    `);
});

test('preview card accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-previewcard--open');
  await expect(page.getByRole('dialog', { name: 'Ada Lovelace' })).toMatchAriaSnapshot(`
      - dialog "Ada Lovelace":
        - heading "Ada Lovelace" [level=3]
        - paragraph: Mathematician and writer, known for the first published algorithm.
    `);
});

test('select accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-select--open');
  await expect(page.getByRole('listbox')).toMatchAriaSnapshot(`
      - listbox:
        - option "Free" [selected]
        - option "Pro"
    `);
});

test('menu accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-menu--open');
  await expect(page.getByRole('menu')).toMatchAriaSnapshot(`
      - menu:
        - menuitem "Rename"
        - menuitem "Duplicate"
    `);
});

test('menu submenu accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-menu--submenu-open');
  const menus = page.getByRole('menu');
  await expect(menus).toHaveCount(2);
  await expect(menus.first()).toMatchAriaSnapshot(`
      - menu:
        - menuitem "Rename"
        - menuitem "Share" [expanded]
        - menuitem "Archive"
    `);
  await expect(menus.nth(1)).toMatchAriaSnapshot(`
      - menu:
        - menuitem "Copy link"
        - menuitem "Email"
    `);
});

test('combobox accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-combobox--open');
  await expect(page.getByRole('listbox')).toMatchAriaSnapshot(`
      - listbox:
        - option "Ada Lovelace"
        - option "Grace Hopper"
    `);
});

test('navigation menu accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-navigationmenu--open');
  await expect(page.getByRole('navigation', { name: 'Main' })).toMatchAriaSnapshot(`
      - navigation "Main":
        - list:
          - listitem:
            - button "Products" [expanded]
          - listitem:
            - button "Docs"
    `);
});

test('toast accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-toast--open');
  await expect(page.getByRole('status')).toMatchAriaSnapshot(`
      - status:
        - text: Saved Your changes were saved.
        - button "Undo"
        - button "Dismiss notification": Dismiss
    `);
});

test('drawer accessible tree', async ({ page }) => {
  await gotoStory(page, 'components-drawer--open');
  await expect(page.getByRole('dialog', { name: 'Settings' })).toMatchAriaSnapshot(`
      - dialog "Settings":
        - heading "Settings" [level=2]
        - paragraph: Adjust your workspace preferences.
        - button "Close"
    `);
});
