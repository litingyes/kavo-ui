import { appSurfaceStyleCases } from './style-cases-app-surfaces';
import type { StyleCase, StyleCheck } from './style-types';

const typography = (selector: string): StyleCheck[] => [
  { selector, property: 'font-size', token: '--kavo-font-size-base' },
];

export const styleCases: StyleCase[] = [
  { component: 'accordion', id: 'components-accordion--default', root: '.kavo-accordion' },
  {
    component: 'alert-dialog',
    id: 'components-alertdialog--open',
    root: '.kavo-alert-dialog-content',
    checks: [
      {
        selector: '.kavo-alert-dialog-content',
        property: 'border-radius',
        token: '--kavo-dialog-radius',
      },
    ],
  },
  {
    component: 'autocomplete',
    id: 'components-autocomplete--open',
    root: '.kavo-combobox-input',
    checks: [
      { selector: '.kavo-combobox-input', property: 'font-size', token: '--kavo-font-size-base' },
    ],
  },
  { component: 'avatar', id: 'components-avatar--default', root: '.kavo-avatar' },
  {
    component: 'button',
    id: 'components-button--primary',
    root: '.kavo-button',
    checks: [
      { selector: '.kavo-button', property: 'height', token: '--kavo-control-height-md' },
      { selector: '.kavo-button', property: 'font-size', token: '--kavo-font-size-base' },
      { selector: '.kavo-button', property: 'font-weight', token: '--kavo-font-weight-medium' },
    ],
  },
  {
    component: 'checkbox',
    id: 'components-checkbox--default',
    root: '.kavo-checkbox',
    checks: [
      { selector: '.kavo-checkbox', property: 'width', token: '--kavo-checkbox-size' },
      { selector: '.kavo-checkbox', property: 'border-radius', token: '--kavo-checkbox-radius' },
    ],
  },
  { component: 'checkbox-group', id: 'components-checkbox--group', root: '.kavo-checkbox-group' },
  { component: 'collapsible', id: 'components-collapsible--default', root: '.kavo-collapsible' },
  {
    component: 'combobox',
    id: 'components-combobox--open',
    root: '.kavo-combobox-input',
    checks: [
      { selector: '.kavo-combobox-input', property: 'font-size', token: '--kavo-font-size-base' },
      { selector: '.kavo-combobox-popup', property: 'border-radius', token: '--kavo-radius-md' },
      {
        selector: '.kavo-combobox-trigger',
        property: 'block-size',
        token: '--kavo-control-height-md',
      },
    ],
  },
  {
    component: 'context-menu',
    id: 'components-contextmenu--default',
    root: '.kavo-context-menu-trigger',
  },
  {
    component: 'dialog',
    id: 'components-dialog--open',
    root: '.kavo-dialog-content',
    checks: [
      {
        selector: '.kavo-dialog-content',
        property: 'border-radius',
        token: '--kavo-dialog-radius',
      },
      { selector: '.kavo-dialog-title', property: 'font-size', token: '--kavo-font-size-lg' },
      {
        selector: '.kavo-dialog-title',
        property: 'font-weight',
        token: '--kavo-font-weight-semibold',
      },
    ],
  },
  {
    component: 'drawer',
    id: 'components-drawer--open',
    root: '.kavo-drawer-content',
  },
  {
    component: 'field',
    id: 'components-field--default',
    root: '.kavo-field',
    checks: [
      { selector: '.kavo-field-label', property: 'font-size', token: '--kavo-font-size-sm' },
      {
        selector: '.kavo-field-label',
        property: 'font-weight',
        token: '--kavo-font-weight-medium',
      },
    ],
  },
  { component: 'fieldset', id: 'components-fieldset--default', root: '.kavo-fieldset' },
  { component: 'form', id: 'components-form--default', root: '.kavo-form' },
  {
    component: 'input',
    id: 'components-input--default',
    root: '.kavo-input',
    checks: [
      { selector: '.kavo-input', property: 'height', token: '--kavo-control-height-md' },
      ...typography('.kavo-input'),
    ],
  },
  {
    component: 'menu',
    id: 'components-menu--open',
    root: '.kavo-menu-popup',
    checks: [
      { selector: '.kavo-menu-popup', property: 'border-radius', token: '--kavo-radius-md' },
    ],
  },
  { component: 'menubar', id: 'components-menubar--default', root: '.kavo-menubar' },
  { component: 'meter', id: 'components-meter--default', root: '.kavo-meter' },
  {
    component: 'navigation-menu',
    id: 'components-navigationmenu--open',
    root: '.kavo-navigation-menu',
  },
  {
    component: 'number-field',
    id: 'components-numberfield--default',
    root: '.kavo-number-field',
    checks: [
      {
        selector: '.kavo-number-field-input',
        property: 'font-size',
        token: '--kavo-font-size-base',
      },
      {
        selector: '.kavo-number-field-scrub-area',
        property: 'font-size',
        token: '--kavo-font-size-sm',
      },
      {
        selector: '.kavo-number-field-scrub-area',
        property: 'font-weight',
        token: '--kavo-font-weight-medium',
      },
    ],
  },
  {
    component: 'otp-field',
    id: 'components-otpfield--default',
    root: '.kavo-otp-field',
    checks: [
      { selector: '.kavo-otp-field-input', property: 'font-size', token: '--kavo-font-size-xl' },
    ],
  },
  {
    component: 'popover',
    id: 'components-popover--open',
    root: '.kavo-popover-popup',
    checks: [
      { selector: '.kavo-popover-popup', property: 'border-radius', token: '--kavo-radius-lg' },
    ],
  },
  {
    component: 'preview-card',
    id: 'components-previewcard--open',
    root: '.kavo-preview-card-popup',
    checks: [
      {
        selector: '.kavo-preview-card-popup',
        property: 'border-radius',
        token: '--kavo-radius-lg',
      },
    ],
  },
  { component: 'progress', id: 'components-progress--default', root: '.kavo-progress' },
  {
    component: 'radio-group',
    id: 'components-radiogroup--default',
    root: '.kavo-radio-group',
    checks: [{ selector: '.kavo-radio', property: 'width', token: '--kavo-radio-size' }],
  },
  { component: 'scroll-area', id: 'components-scrollarea--default', root: '.kavo-scroll-area' },
  {
    component: 'select',
    id: 'components-select--open',
    root: '.kavo-select-trigger',
    checks: [
      { selector: '.kavo-select-trigger', property: 'height', token: '--kavo-control-height-md' },
      ...typography('.kavo-select-trigger'),
      { selector: '.kavo-select-popup', property: 'border-radius', token: '--kavo-radius-md' },
      {
        selector: '.kavo-select-item-indicator',
        property: 'background-color',
        token: '--kavo-color-action-primary',
      },
    ],
  },
  { component: 'separator', id: 'components-separator--horizontal', root: '.kavo-separator' },
  { component: 'slider', id: 'components-slider--default', root: '.kavo-slider' },
  {
    component: 'switch',
    id: 'components-switch--default',
    root: '.kavo-switch',
    checks: [{ selector: '.kavo-switch', property: 'width', token: '--kavo-switch-width' }],
  },
  {
    component: 'tabs',
    id: 'components-tabs--underline',
    root: '.kavo-tabs-list',
    checks: [...typography('.kavo-tabs-trigger')],
  },
  {
    component: 'toast',
    id: 'components-toast--open',
    root: '.kavo-toast',
    checks: [
      { selector: '.kavo-toast', property: 'border-radius', token: '--kavo-radius-md' },
      { selector: '.kavo-toast-title', property: 'font-size', token: '--kavo-font-size-sm' },
      {
        selector: '.kavo-toast-title',
        property: 'font-weight',
        token: '--kavo-font-weight-semibold',
      },
      { selector: '.kavo-toast-action', property: 'font-size', token: '--kavo-font-size-xs' },
    ],
  },
  {
    component: 'toggle',
    id: 'components-toggle--default',
    root: '.kavo-toggle',
    checks: [
      { selector: '.kavo-toggle', property: 'height', token: '--kavo-toggle-height' },
      ...typography('.kavo-toggle'),
    ],
  },
  { component: 'toggle-group', id: 'components-toggle--group', root: '.kavo-toggle-group' },
  {
    component: 'toolbar',
    id: 'components-toolbar--default',
    root: '.kavo-toolbar',
    checks: [
      {
        selector: '.kavo-toolbar-button',
        property: 'block-size',
        token: '--kavo-control-height-md',
      },
    ],
  },
  {
    component: 'tooltip',
    id: 'components-tooltip--open',
    root: '.kavo-tooltip-popup',
    checks: [
      { selector: '.kavo-tooltip-popup', property: 'border-radius', token: '--kavo-radius-sm' },
    ],
  },
  ...appSurfaceStyleCases,
];
