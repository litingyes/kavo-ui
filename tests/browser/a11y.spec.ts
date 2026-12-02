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
  { id: 'components-checkbox--default' },
  { id: 'components-checkbox--checked' },
  { id: 'components-checkbox--indeterminate' },
  { id: 'components-checkbox--disabled' },
  { id: 'components-checkbox--group' },
  { id: 'components-switch--default' },
  { id: 'components-switch--checked' },
  { id: 'components-switch--disabled' },
  { id: 'components-radiogroup--default' },
  { id: 'components-radiogroup--disabled' },
  { id: 'components-toggle--default' },
  { id: 'components-toggle--pressed' },
  { id: 'components-toggle--group' },
  { id: 'components-toggle--multiple' },
  { id: 'components-toggle--disabled' },
  { id: 'components-fieldset--default' },
  { id: 'components-fieldset--disabled' },
  { id: 'components-form--default' },
  { id: 'components-form--validation' },
  { id: 'components-form--server-errors' },
  { id: 'components-field--validation' },
  { id: 'components-collapsible--default' },
  { id: 'components-collapsible--open' },
  { id: 'components-collapsible--disabled' },
  { id: 'components-accordion--default' },
  { id: 'components-accordion--multiple' },
  { id: 'components-accordion--disabled' },
  { id: 'components-avatar--default' },
  { id: 'components-avatar--fallback' },
  { id: 'components-avatar--sizes' },
  { id: 'components-progress--default' },
  { id: 'components-progress--complete' },
  { id: 'components-progress--indeterminate' },
  { id: 'components-meter--default' },
  { id: 'components-meter--poor' },
  { id: 'components-toolbar--default' },
  { id: 'components-toolbar--vertical' },
  { id: 'components-toolbar--disabled' },
  { id: 'components-separator--horizontal' },
  { id: 'components-separator--vertical' },
  { id: 'components-separator--decorative' },
  { id: 'components-alertdialog--open' },
  { id: 'components-button--focusable-disabled' },
  { id: 'components-dialog--viewport' },
  { id: 'components-collapsible--open', theme: 'dark' },
  { id: 'components-accordion--default', theme: 'dark' },
  { id: 'components-avatar--fallback', theme: 'dark' },
  { id: 'components-progress--default', theme: 'dark' },
  { id: 'components-toolbar--default', theme: 'dark' },
  { id: 'components-slider--default' },
  { id: 'components-slider--range' },
  { id: 'components-slider--vertical' },
  { id: 'components-slider--disabled' },
  { id: 'components-numberfield--default' },
  { id: 'components-numberfield--bounds' },
  { id: 'components-numberfield--disabled' },
  { id: 'components-otpfield--default' },
  { id: 'components-otpfield--filled' },
  { id: 'components-otpfield--disabled' },
  { id: 'components-scrollarea--default' },
  { id: 'components-scrollarea--horizontal' },
  { id: 'components-scrollarea--both' },
  { id: 'components-popover--default' },
  { id: 'components-popover--open' },
  { id: 'components-popover--with-arrow' },
  { id: 'components-tooltip--open' },
  { id: 'components-tooltip--with-arrow' },
  { id: 'components-previewcard--open' },
  { id: 'components-previewcard--with-arrow' },
  { id: 'components-popover--open', theme: 'dark' },
  { id: 'components-tooltip--open', theme: 'dark' },
  { id: 'components-previewcard--open', theme: 'dark' },
  { id: 'components-slider--default', theme: 'dark' },
  { id: 'components-numberfield--default', theme: 'dark' },
  { id: 'components-otpfield--filled', theme: 'dark' },
  { id: 'components-scrollarea--default', theme: 'dark' },
  { id: 'components-alertdialog--open', theme: 'dark' },
  { id: 'components-checkbox--group', theme: 'dark' },
  { id: 'components-switch--checked', theme: 'dark' },
  { id: 'components-radiogroup--default', theme: 'dark' },
  { id: 'components-toggle--group', theme: 'dark' },
  { id: 'components-form--validation', theme: 'dark' },
  { id: 'components-field--validation', theme: 'dark' },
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
