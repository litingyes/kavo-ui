import { expect, test } from '@playwright/test';
import { gotoStory } from './utils';

test.describe('ARIA snapshots (app surfaces)', () => {
  test.skip(
    ({ browserName }) => browserName !== 'chromium',
    'ARIA snapshots run on Chromium; cross-browser behavior is covered separately.',
  );

  test('table accessible tree', async ({ page }) => {
    await gotoStory(page, 'components-table--default');
    await expect(page.getByRole('table', { name: 'Team members' })).toMatchAriaSnapshot(`
        - table "Team members":
          - caption: Team members
          - rowgroup:
            - row "Name Email Role":
              - columnheader "Name"
              - columnheader "Email"
              - columnheader "Role"
          - rowgroup:
            - row "Ada Lovelace ada@kavo.dev Owner":
              - cell "Ada Lovelace"
              - cell "ada@kavo.dev"
              - cell "Owner"
            - row "Grace Hopper grace@kavo.dev Admin":
              - cell "Grace Hopper"
              - cell "grace@kavo.dev"
              - cell "Admin"
            - row "Alan Turing alan@kavo.dev Engineer":
              - cell "Alan Turing"
              - cell "alan@kavo.dev"
              - cell "Engineer"
            - row "Katherine Johnson katherine@kavo.dev Analyst":
              - cell "Katherine Johnson"
              - cell "katherine@kavo.dev"
              - cell "Analyst"
          - rowgroup:
            - row "4 members":
              - cell "4 members"
      `);
  });

  test('pagination accessible tree', async ({ page }) => {
    await gotoStory(page, 'components-pagination--default');
    await expect(page.getByRole('navigation', { name: 'Search results pages' }))
      .toMatchAriaSnapshot(`
        - navigation "Search results pages":
          - list:
            - listitem:
              - button "Previous page": Previous
            - listitem:
              - button "1"
            - listitem: "2"
            - listitem:
              - button "3"
            - listitem:
              - button "4"
            - listitem:
              - button "5"
            - listitem:
              - button "Next page": Next
      `);
  });

  test('breadcrumb accessible tree', async ({ page }) => {
    await gotoStory(page, 'components-breadcrumb--default');
    await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toMatchAriaSnapshot(`
        - navigation "Breadcrumb":
          - list:
            - listitem:
              - link "Home":
                - /url: /
            - listitem:
              - link "Projects":
                - /url: /projects
            - listitem: Project Atlas
      `);
  });
});
