import type { StyleCase } from './style-types';

/** App-surface components added after the Base UI parity program. */
export const appSurfaceStyleCases: StyleCase[] = [
  {
    component: 'card',
    id: 'components-card--default',
    root: '.kavo-card',
    checks: [{ selector: '.kavo-card', property: 'border-radius', token: '--kavo-card-radius' }],
  },
  {
    component: 'badge',
    id: 'components-badge--variants',
    root: '.kavo-badge',
    checks: [
      { selector: '.kavo-badge', property: 'block-size', token: '--kavo-badge-height-md' },
      { selector: '.kavo-badge', property: 'font-size', token: '--kavo-font-size-xs' },
    ],
  },
  {
    component: 'skeleton',
    id: 'components-skeleton--text',
    root: '.kavo-skeleton',
    checks: [
      { selector: '.kavo-skeleton', property: 'block-size', token: '--kavo-skeleton-height-text' },
      { selector: '.kavo-skeleton', property: 'border-radius', token: '--kavo-skeleton-radius' },
    ],
  },
  {
    component: 'empty',
    id: 'components-empty--default',
    root: '.kavo-empty',
    checks: [
      { selector: '.kavo-empty-title', property: 'font-size', token: '--kavo-font-size-md' },
    ],
  },
  {
    component: 'table',
    id: 'components-table--default',
    root: '.kavo-table',
    checks: [
      { selector: '.kavo-table-head', property: 'height', token: '--kavo-table-header-height' },
      { selector: '.kavo-table-head', property: 'font-size', token: '--kavo-font-size-xs' },
      { selector: '.kavo-table-cell', property: 'font-size', token: '--kavo-font-size-base' },
    ],
  },
  {
    component: 'pagination',
    id: 'components-pagination--default',
    root: '.kavo-pagination',
    checks: [
      { selector: '.kavo-pagination-link', property: 'height', token: '--kavo-control-height-md' },
      { selector: '.kavo-pagination-link', property: 'font-size', token: '--kavo-font-size-sm' },
    ],
  },
  {
    component: 'breadcrumb',
    id: 'components-breadcrumb--default',
    root: '.kavo-breadcrumb',
    checks: [
      { selector: '.kavo-breadcrumb-link', property: 'font-size', token: '--kavo-font-size-sm' },
    ],
  },
];
