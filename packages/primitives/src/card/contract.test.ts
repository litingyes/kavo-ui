import { describe, expect, it } from 'vitest';
import {
  getCardContentProps,
  getCardDescriptionProps,
  getCardFooterProps,
  getCardHeaderProps,
  getCardMediaProps,
  getCardRootProps,
  getCardTitleProps,
} from './contract';

describe('card contract', () => {
  it('card.parts: emits every styled part hook', () => {
    expect(getCardHeaderProps()).toEqual({ 'data-kavo-card-header': '' });
    expect(getCardMediaProps()).toEqual({ 'data-kavo-card-media': '' });
    expect(getCardTitleProps()).toEqual({ 'data-kavo-card-title': '' });
    expect(getCardDescriptionProps()).toEqual({ 'data-kavo-card-description': '' });
    expect(getCardContentProps()).toEqual({ 'data-kavo-card-content': '' });
    expect(getCardFooterProps()).toEqual({ 'data-kavo-card-footer': '' });
  });

  it('card.variants: defaults to outline and md, and forwards both axes', () => {
    expect(getCardRootProps()).toEqual({
      'data-kavo-card': '',
      'data-variant': 'outline',
      'data-padding': 'md',
    });
    expect(getCardRootProps({ variant: 'elevated', padding: 'none' })).toEqual({
      'data-kavo-card': '',
      'data-variant': 'elevated',
      'data-padding': 'none',
    });
  });
});
