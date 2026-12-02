import type { FloatingAlign, FloatingSide } from '@kavo-ui/core';

export interface PreviewCardState {
  open: boolean;
}

export interface PreviewCardIds {
  triggerId: string;
  popupId: string;
  titleId: string;
  descriptionId: string;
}

export function getPreviewCardIds(baseId: string): PreviewCardIds {
  return {
    triggerId: `${baseId}-trigger`,
    popupId: `${baseId}-popup`,
    titleId: `${baseId}-title`,
    descriptionId: `${baseId}-description`,
  };
}

export interface PreviewCardTriggerPartProps {
  type: 'button';
  id: string;
  'aria-haspopup': 'dialog';
  'aria-expanded': 'true' | 'false';
  'aria-controls'?: string;
  'data-kavo-preview-card-trigger': '';
  'data-state': 'open' | 'closed';
}

export function getPreviewCardTriggerProps(
  state: PreviewCardState,
  ids: PreviewCardIds,
): PreviewCardTriggerPartProps {
  return {
    type: 'button',
    id: ids.triggerId,
    'aria-haspopup': 'dialog',
    'aria-expanded': state.open ? 'true' : 'false',
    'aria-controls': state.open ? ids.popupId : undefined,
    'data-kavo-preview-card-trigger': '',
    'data-state': state.open ? 'open' : 'closed',
  };
}

export interface PreviewCardPositionerOptions {
  side?: FloatingSide;
  align?: FloatingAlign;
  positioned?: boolean;
}

export interface PreviewCardPositionerPartProps {
  'data-kavo-preview-card-positioner': '';
  'data-side': FloatingSide;
  'data-align': FloatingAlign;
  'data-positioned'?: '';
}

export function getPreviewCardPositionerProps(
  options: PreviewCardPositionerOptions = {},
): PreviewCardPositionerPartProps {
  return {
    'data-kavo-preview-card-positioner': '',
    'data-side': options.side ?? 'bottom',
    'data-align': options.align ?? 'start',
    'data-positioned': options.positioned ? '' : undefined,
  };
}

export interface PreviewCardPopupOptions {
  hasTitle?: boolean;
  hasDescription?: boolean;
  ariaLabel?: string;
}

export interface PreviewCardPopupPartProps {
  role: 'dialog';
  id: string;
  tabIndex: number;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-label'?: string;
  'data-kavo-preview-card-popup': '';
  'data-state': 'open' | 'closed';
}

export function getPreviewCardPopupProps(
  state: PreviewCardState,
  ids: PreviewCardIds,
  options: PreviewCardPopupOptions = {},
): PreviewCardPopupPartProps {
  return {
    role: 'dialog',
    id: ids.popupId,
    tabIndex: -1,
    'aria-labelledby': options.hasTitle ? ids.titleId : undefined,
    'aria-describedby': options.hasDescription ? ids.descriptionId : undefined,
    'aria-label': options.ariaLabel,
    'data-kavo-preview-card-popup': '',
    'data-state': state.open ? 'open' : 'closed',
  };
}

export function getPreviewCardTitleProps(ids: PreviewCardIds): {
  id: string;
  'data-kavo-preview-card-title': '';
} {
  return { id: ids.titleId, 'data-kavo-preview-card-title': '' };
}

export function getPreviewCardDescriptionProps(ids: PreviewCardIds): {
  id: string;
  'data-kavo-preview-card-description': '';
} {
  return { id: ids.descriptionId, 'data-kavo-preview-card-description': '' };
}

export function getPreviewCardArrowProps(): {
  'aria-hidden': true;
  'data-kavo-preview-card-arrow': '';
} {
  return { 'aria-hidden': true, 'data-kavo-preview-card-arrow': '' };
}
