/**
 * Documented exceptions for the style contract.
 *
 * Every waiver is part of the delivery standard: it needs a reason, and the
 * contract test reports the file that depends on it. Remove a waiver when the
 * underlying hook becomes real styling.
 */

/** Hooks emitted by the styled layer whose look comes from another class. */
export const classWaivers = {
  'kavo-context-menu-popup': 'Alias of .kavo-menu-popup; ContextMenu.Popup renders both classes.',
  'kavo-dialog-close': 'Consumer styling hook; the part renders Button.',
  'kavo-dialog-trigger': 'Consumer styling hook; the part renders Button.',
  'kavo-drawer-trigger': 'Consumer styling hook; the part renders Button.',
  'kavo-field-control': 'Alias marker on Input; geometry comes from .kavo-input.',
  'kavo-menu-link-item': 'Alias marker on .kavo-menu-item.',
} satisfies Record<string, string>;

/** Custom properties set by a component at runtime when detection is ambiguous. */
export const variableWaivers = {} satisfies Record<string, string>;

/** Literal values that are technically not tokens, with the reason they are safe. */
export const valueWaivers = [
  {
    file: 'button.css',
    value: '700ms',
    reason: 'Spinner rotation is intentionally faster than the motion scale.',
  },
  {
    file: 'progress.css',
    value: '1.4s',
    reason: 'Indeterminate loop is deliberately slower than the UI motion scale.',
  },
] as const;
