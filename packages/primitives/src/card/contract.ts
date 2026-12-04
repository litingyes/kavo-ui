export type CardVariant = 'outline' | 'elevated' | 'ghost';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardRootState {
  variant?: CardVariant;
  padding?: CardPadding;
}

export interface CardRootPartProps {
  'data-kavo-card': '';
  'data-variant': CardVariant;
  'data-padding': CardPadding;
}

export function getCardRootProps(state: CardRootState = {}): CardRootPartProps {
  return {
    'data-kavo-card': '',
    'data-variant': state.variant ?? 'outline',
    'data-padding': state.padding ?? 'md',
  };
}

export interface CardHeaderPartProps {
  'data-kavo-card-header': '';
}

export function getCardHeaderProps(): CardHeaderPartProps {
  return { 'data-kavo-card-header': '' };
}

export interface CardMediaPartProps {
  'data-kavo-card-media': '';
}

export function getCardMediaProps(): CardMediaPartProps {
  return { 'data-kavo-card-media': '' };
}

export interface CardTitlePartProps {
  'data-kavo-card-title': '';
}

export function getCardTitleProps(): CardTitlePartProps {
  return { 'data-kavo-card-title': '' };
}

export interface CardDescriptionPartProps {
  'data-kavo-card-description': '';
}

export function getCardDescriptionProps(): CardDescriptionPartProps {
  return { 'data-kavo-card-description': '' };
}

export interface CardContentPartProps {
  'data-kavo-card-content': '';
}

export function getCardContentProps(): CardContentPartProps {
  return { 'data-kavo-card-content': '' };
}

export interface CardFooterPartProps {
  'data-kavo-card-footer': '';
}

export function getCardFooterProps(): CardFooterPartProps {
  return { 'data-kavo-card-footer': '' };
}
