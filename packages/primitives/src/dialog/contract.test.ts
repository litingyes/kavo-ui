import { describe, expect, it, vi } from 'vitest';
import {
  getDialogBackdropProps,
  getDialogCloseHandlers,
  getDialogCloseProps,
  getDialogContentProps,
  getDialogDescriptionProps,
  getDialogIds,
  getDialogTitleProps,
  getDialogTriggerHandlers,
  getDialogTriggerProps,
  isDialogPresent,
  type DialogState,
} from './contract';

const ids = getDialogIds('dialog');

const closed: DialogState = {
  open: false,
  modal: true,
  hasTitle: false,
  hasDescription: false,
};

const open: DialogState = {
  open: true,
  modal: true,
  hasTitle: true,
  hasDescription: true,
};

describe('dialog contract', () => {
  it('dialog.controlled: the trigger reflects and toggles open state', () => {
    const setOpen = vi.fn<(open: boolean) => void>();

    expect(getDialogTriggerProps(closed, ids)['aria-expanded']).toBe('false');
    expect(getDialogTriggerProps(open, ids)['aria-expanded']).toBe('true');

    getDialogTriggerHandlers({ open: false, setOpen }).onClick({
      target: null,
      defaultPrevented: false,
      preventDefault: () => {},
    });
    expect(setOpen).toHaveBeenCalledWith(true);
  });

  it('dialog.accessible-name: wires the title into aria-labelledby', () => {
    const props = getDialogContentProps(open, ids);

    expect(props['aria-labelledby']).toBe(ids.titleId);
    expect(props['aria-describedby']).toBe(ids.descriptionId);
    expect(props.role).toBe('dialog');
    expect(props.tabIndex).toBe(-1);
  });

  it('dialog.accessible-name: omits title and description wiring when absent', () => {
    const props = getDialogContentProps(closed, ids);

    expect(props['aria-labelledby']).toBeUndefined();
    expect(props['aria-describedby']).toBeUndefined();
  });

  it('dialog.accessible-name: falls back to aria-label', () => {
    expect(getDialogContentProps(closed, ids, { ariaLabel: 'Settings' })['aria-label']).toBe(
      'Settings',
    );
  });

  it('dialog.alertdialog: alertdialog is opt-in and still uses the same id wiring', () => {
    expect(getDialogContentProps(open, ids, { role: 'alertdialog' }).role).toBe('alertdialog');
  });

  it('dialog.background-inert: aria-modal is only emitted for modal dialogs', () => {
    expect(getDialogContentProps(open, ids)['aria-modal']).toBe('true');
    expect(getDialogContentProps({ ...open, modal: false }, ids)['aria-modal']).toBeUndefined();
  });

  it('dialog.escape-to-close: the trigger advertises a dialog popup and controls it when open', () => {
    const trigger = getDialogTriggerProps(closed, ids);

    expect(trigger['aria-haspopup']).toBe('dialog');
    expect(trigger['aria-controls']).toBeUndefined();
    expect(getDialogTriggerProps(open, ids)['aria-controls']).toBe(ids.contentId);
    expect(trigger['data-state']).toBe('closed');
    expect(getDialogTriggerProps(open, ids)['data-state']).toBe('open');
  });

  it('dialog.accessible-name: title and description expose stable ids', () => {
    expect(getDialogTitleProps(ids)).toStrictEqual({
      id: ids.titleId,
      'data-kavo-dialog-title': '',
    });
    expect(getDialogDescriptionProps(ids).id).toBe(ids.descriptionId);
    expect(getDialogTitleProps(ids, 'custom').id).toBe('custom');
  });

  it('dialog.background-inert: the backdrop is hidden from assistive technology', () => {
    expect(getDialogBackdropProps(open)).toStrictEqual({
      'aria-hidden': 'true',
      'data-kavo-dialog-backdrop': '',
      'data-state': 'open',
    });
  });

  it('dialog.controlled: close only requests closing', () => {
    const setOpen = vi.fn<(open: boolean) => void>();
    getDialogCloseHandlers({ setOpen }).onClick({
      target: null,
      defaultPrevented: false,
      preventDefault: () => {},
    });

    expect(setOpen).toHaveBeenCalledWith(false);
    expect(getDialogCloseProps().type).toBe('button');
  });

  it('dialog.nested-layers: parts render while open or animating out', () => {
    expect(isDialogPresent({ open: true, present: false })).toBe(true);
    expect(isDialogPresent({ open: false, present: true })).toBe(true);
    expect(isDialogPresent({ open: false, present: false })).toBe(false);
  });
});
