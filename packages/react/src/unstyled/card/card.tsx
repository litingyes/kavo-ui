import type { DataAttributes } from '@kavo-ui/core';
import {
  getCardContentProps,
  getCardDescriptionProps,
  getCardFooterProps,
  getCardHeaderProps,
  getCardMediaProps,
  getCardRootProps,
  getCardTitleProps,
  type CardPadding,
  type CardVariant,
} from '@kavo-ui/primitives';
import * as React from 'react';

export interface CardRootProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  variant?: CardVariant;
  padding?: CardPadding;
}

export const CardRoot = React.forwardRef<HTMLDivElement, CardRootProps>(function CardRoot(
  { variant = 'outline', padding = 'md', ...props },
  ref,
) {
  return <div ref={ref} {...getCardRootProps({ variant, padding })} {...props} />;
});

CardRoot.displayName = 'Card.Root';

export type CardHeaderProps = React.HTMLAttributes<HTMLDivElement> & DataAttributes;

export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  function CardHeader(props, ref) {
    return <div ref={ref} {...getCardHeaderProps()} {...props} />;
  },
);

CardHeader.displayName = 'Card.Header';

export type CardMediaProps = React.HTMLAttributes<HTMLDivElement> & DataAttributes;

export const CardMedia = React.forwardRef<HTMLDivElement, CardMediaProps>(
  function CardMedia(props, ref) {
    return <div ref={ref} {...getCardMediaProps()} {...props} />;
  },
);

CardMedia.displayName = 'Card.Media';

export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 2 | 3 | 4 | 5 | 6;
}

export const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(function CardTitle(
  { level = 3, ...props },
  ref,
) {
  const tag = `h${level}`;
  return React.createElement(tag, { ref, ...getCardTitleProps(), ...props });
});

CardTitle.displayName = 'Card.Title';

export type CardDescriptionProps = React.HTMLAttributes<HTMLParagraphElement> & DataAttributes;

export const CardDescription = React.forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  function CardDescription(props, ref) {
    return <p ref={ref} {...getCardDescriptionProps()} {...props} />;
  },
);

CardDescription.displayName = 'Card.Description';

export type CardContentProps = React.HTMLAttributes<HTMLDivElement> & DataAttributes;

export const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  function CardContent(props, ref) {
    return <div ref={ref} {...getCardContentProps()} {...props} />;
  },
);

CardContent.displayName = 'Card.Content';

export type CardFooterProps = React.HTMLAttributes<HTMLDivElement> & DataAttributes;

export const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  function CardFooter(props, ref) {
    return <div ref={ref} {...getCardFooterProps()} {...props} />;
  },
);

CardFooter.displayName = 'Card.Footer';

export const Card = {
  Root: CardRoot,
  Header: CardHeader,
  Media: CardMedia,
  Title: CardTitle,
  Description: CardDescription,
  Content: CardContent,
  Footer: CardFooter,
};
