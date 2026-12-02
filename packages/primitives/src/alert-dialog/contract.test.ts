import { describe, expect, it } from 'vitest';
import { getAlertDialogContentProps } from './contract';

describe('alert-dialog contract', () => {
  it('alert-dialog.role: uses alertdialog instead of dialog', () => {
    expect(getAlertDialogContentProps({ open: true }).role).toBe('alertdialog');
  });

  it('alert-dialog.state: mirrors the dialog open state', () => {
    expect(getAlertDialogContentProps({ open: true })['data-state']).toBe('open');
    expect(getAlertDialogContentProps({ open: false })['data-state']).toBe('closed');
  });
});
