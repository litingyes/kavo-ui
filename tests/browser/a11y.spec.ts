import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { gotoStory, type Theme } from './utils';

interface AxeCase {
  id: string;
  theme?: Theme;
}

const cases: AxeCase[] = [
  { id: 'components-button--primary' },
  { id: 'components-button--secondary' },
  { id: 'components-button--ghost' },
  { id: 'components-button--destructive' },
  { id: 'components-button--loading' },
  { id: 'components-button--disabled' },
  { id: 'components-field--default' },
  { id: 'components-field--with-description' },
  { id: 'components-field--invalid' },
  { id: 'components-field--disabled' },
  { id: 'components-input--sizes' },
  { id: 'components-input--invalid' },
  { id: 'components-input--with-field' },
  { id: 'components-tabs--underline' },
  { id: 'components-tabs--pill' },
  { id: 'components-tabs--vertical' },
  { id: 'components-tabs--manual-activation' },
  { id: 'components-tabs--disabled' },
  { id: 'components-tabs--controlled' },
  { id: 'components-tabs--rtl' },
  { id: 'components-dialog--default' },
  { id: 'components-dialog--open' },
  { id: 'components-dialog--confirmation' },
  { id: 'components-dialog--form' },
  { id: 'components-dialog--long-content' },
  { id: 'components-dialog--nested' },
  { id: 'components-button--primary', theme: 'dark' },
  { id: 'components-field--invalid', theme: 'dark' },
  { id: 'components-tabs--underline', theme: 'dark' },
  { id: 'components-dialog--open', theme: 'dark' },
  { id: 'components-dialog--confirmation', theme: 'dark' },
];

test.describe('Accessibility (axe, component-scoped)', () => {
  for (const { id, theme = 'light' } of cases) {
    test(`${id} ${theme}`, async ({ page }) => {
      await gotoStory(page, id, theme);

      const builder = new AxeBuilder({ page })
        .include('#storybook-root')
        .disableRules(['region', 'landmark-one-main', 'page-has-heading-one']);

      if (await page.locator('[data-kavo-portal-root]').count()) {
        builder.include('[data-kavo-portal-root]');
      }

      const results = await builder.analyze();
      expect(
        results.violations,
        `axe violations:\n${JSON.stringify(results.violations, null, 2)}`,
      ).toEqual([]);
    });
  }
});
