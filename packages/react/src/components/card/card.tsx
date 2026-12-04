import {
  CardContent as PrimitiveCardContent,
  CardDescription as PrimitiveCardDescription,
  CardFooter as PrimitiveCardFooter,
  CardHeader as PrimitiveCardHeader,
  CardMedia as PrimitiveCardMedia,
  CardRoot as PrimitiveCardRoot,
  CardTitle as PrimitiveCardTitle,
  type CardContentProps as PrimitiveCardContentProps,
  type CardDescriptionProps as PrimitiveCardDescriptionProps,
  type CardFooterProps as PrimitiveCardFooterProps,
  type CardHeaderProps as PrimitiveCardHeaderProps,
  type CardMediaProps as PrimitiveCardMediaProps,
  type CardRootProps as PrimitiveCardRootProps,
  type CardTitleProps as PrimitiveCardTitleProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type CardRootProps = PrimitiveCardRootProps;

export const CardRoot = React.forwardRef<HTMLDivElement, CardRootProps>(function CardRoot(
  { className, ...props },
  ref,
) {
  return <PrimitiveCardRoot ref={ref} className={cx('kavo-card', className)} {...props} />;
});

CardRoot.displayName = 'Card.Root';

export type CardHeaderProps = PrimitiveCardHeaderProps;

export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(function CardHeader(
  { className, ...props },
  ref,
) {
  return <PrimitiveCardHeader ref={ref} className={cx('kavo-card-header', className)} {...props} />;
});

CardHeader.displayName = 'Card.Header';

export type CardMediaProps = PrimitiveCardMediaProps;

export const CardMedia = React.forwardRef<HTMLDivElement, CardMediaProps>(function CardMedia(
  { className, ...props },
  ref,
) {
  return <PrimitiveCardMedia ref={ref} className={cx('kavo-card-media', className)} {...props} />;
});

CardMedia.displayName = 'Card.Media';

export type CardTitleProps = PrimitiveCardTitleProps;

export const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(function CardTitle(
  { className, ...props },
  ref,
) {
  return <PrimitiveCardTitle ref={ref} className={cx('kavo-card-title', className)} {...props} />;
});

CardTitle.displayName = 'Card.Title';

export type CardDescriptionProps = PrimitiveCardDescriptionProps;

export const CardDescription = React.forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  function CardDescription({ className, ...props }, ref) {
    return (
      <PrimitiveCardDescription
        ref={ref}
        className={cx('kavo-card-description', className)}
        {...props}
      />
    );
  },
);

CardDescription.displayName = 'Card.Description';

export type CardContentProps = PrimitiveCardContentProps;

export const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(function CardContent(
  { className, ...props },
  ref,
) {
  return (
    <PrimitiveCardContent ref={ref} className={cx('kavo-card-content', className)} {...props} />
  );
});

CardContent.displayName = 'Card.Content';

export type CardFooterProps = PrimitiveCardFooterProps;

export const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(function CardFooter(
  { className, ...props },
  ref,
) {
  return <PrimitiveCardFooter ref={ref} className={cx('kavo-card-footer', className)} {...props} />;
});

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
