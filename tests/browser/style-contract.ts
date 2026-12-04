/**
 * The visual delivery contract: story coverage, native inputs, focus rings,
 * theme surfaces and the console allowlist.
 */

import type { FocusRingCase, NativeInputCase, ThemeSurfaceCase } from './style-types';

export type {
  FocusRingCase,
  NativeInputCase,
  StyleCase,
  StyleCheck,
  StyleProperty,
  ThemeSurfaceCase,
} from './style-types';
export { styleCases } from './style-cases';

/** Native inputs stay in the accessibility tree but never paint over the indicator. */
export const nativeInputCases: NativeInputCase[] = [
  { id: 'components-checkbox--default', input: '[data-kavo-checkbox-input]' },
  { id: 'components-checkbox--checked', input: '[data-kavo-checkbox-input]' },
  { id: 'components-checkbox--indeterminate', input: '[data-kavo-checkbox-input]' },
  { id: 'components-radiogroup--default', input: '[data-kavo-radio-input]' },
  { id: 'components-switch--default', input: '[data-kavo-switch-input]' },
];

export const focusRingCases: FocusRingCase[] = [
  {
    id: 'components-button--primary',
    target: '.kavo-button',
    ring: '.kavo-button',
    buttonLike: true,
  },
  {
    id: 'components-checkbox--default',
    target: '[data-kavo-checkbox-input]',
    ring: '.kavo-checkbox',
    buttonLike: true,
  },
  {
    id: 'components-radiogroup--default',
    target: '[data-kavo-radio-input]',
    ring: '.kavo-radio',
    buttonLike: true,
  },
  {
    id: 'components-switch--default',
    target: '[data-kavo-switch-input]',
    ring: '.kavo-switch',
    buttonLike: true,
  },
  {
    id: 'components-input--default',
    target: '.kavo-input',
    ring: '.kavo-input',
    buttonLike: false,
  },
  {
    id: 'components-select--default',
    target: '.kavo-select-trigger',
    ring: '.kavo-select-trigger',
    buttonLike: true,
  },
  {
    id: 'components-tabs--underline',
    target: '[role="tab"]',
    ring: '[role="tab"]',
    buttonLike: true,
  },
  {
    id: 'components-pagination--default',
    target: '.kavo-pagination-link:not([data-current])',
    ring: '.kavo-pagination-link:not([data-current])',
    buttonLike: true,
  },
  {
    id: 'components-table--default',
    target: '.kavo-table-container',
    ring: '.kavo-table-container',
    buttonLike: false,
  },
];

/** Surfaces whose background must resolve to a theme token and change with the theme. */
export const themeSurfaceCases: ThemeSurfaceCase[] = [
  { id: 'components-alertdialog--open', selector: '.kavo-alert-dialog-content' },
  { id: 'components-combobox--open', selector: '.kavo-combobox-popup' },
  { id: 'components-dialog--open', selector: '.kavo-dialog-content' },
  { id: 'components-drawer--open', selector: '.kavo-drawer-content' },
  { id: 'components-menu--open', selector: '.kavo-menu-popup' },
  { id: 'components-navigationmenu--open', selector: '.kavo-navigation-menu-content' },
  { id: 'components-popover--open', selector: '.kavo-popover-popup' },
  { id: 'components-previewcard--open', selector: '.kavo-preview-card-popup' },
  { id: 'components-select--open', selector: '.kavo-select-popup' },
  { id: 'components-toast--open', selector: '.kavo-toast' },
  { id: 'components-tooltip--open', selector: '.kavo-tooltip-popup' },
  { id: 'components-card--default', selector: '.kavo-card' },
  { id: 'components-table--default', selector: '.kavo-table-head' },
];

/** Intentional console noise that a story fixture has to produce. */
export const consoleErrorAllowlist: Array<{ id: string; message: string; reason: string }> = [
  {
    id: 'components-avatar--fallback',
    message: 'Failed to load resource',
    reason: 'The fallback story must load a broken image to exercise Avatar.Fallback.',
  },
];
