import { describe, expect, it } from 'vitest';
import {
  getPreviewCardIds,
  getPreviewCardPopupProps,
  getPreviewCardTriggerProps,
} from './contract';

const ids = getPreviewCardIds('p');

describe('preview card contract', () => {
  it('preview-card.trigger: exposes a dialog relationship', () => {
    const props = getPreviewCardTriggerProps({ open: true }, ids);
    expect(props['aria-haspopup']).toBe('dialog');
    expect(props['aria-expanded']).toBe('true');
    expect(props['aria-controls']).toBe(ids.popupId);
  });

  it('preview-card.popup: is named and described', () => {
    const props = getPreviewCardPopupProps({ open: true }, ids, {
      hasTitle: true,
      hasDescription: true,
    });
    expect(props.role).toBe('dialog');
    expect(props['aria-labelledby']).toBe(ids.titleId);
    expect(props['aria-describedby']).toBe(ids.descriptionId);
  });
});
