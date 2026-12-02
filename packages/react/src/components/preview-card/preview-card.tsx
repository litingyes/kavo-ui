import {
  PreviewCardArrow as PrimitivePreviewCardArrow,
  PreviewCardDescription as PrimitivePreviewCardDescription,
  PreviewCardPopup as PrimitivePreviewCardPopup,
  PreviewCardPortal as PrimitivePreviewCardPortal,
  PreviewCardPositioner as PrimitivePreviewCardPositioner,
  PreviewCardRoot as PrimitivePreviewCardRoot,
  PreviewCardTitle as PrimitivePreviewCardTitle,
  PreviewCardTrigger as PrimitivePreviewCardTrigger,
  type PreviewCardArrowProps as PrimitivePreviewCardArrowProps,
  type PreviewCardDescriptionProps as PrimitivePreviewCardDescriptionProps,
  type PreviewCardPopupProps as PrimitivePreviewCardPopupProps,
  type PreviewCardPortalProps as PrimitivePreviewCardPortalProps,
  type PreviewCardPositionerProps as PrimitivePreviewCardPositionerProps,
  type PreviewCardRootProps as PrimitivePreviewCardRootProps,
  type PreviewCardTitleProps as PrimitivePreviewCardTitleProps,
  type PreviewCardTriggerProps as PrimitivePreviewCardTriggerProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type PreviewCardRootProps = PrimitivePreviewCardRootProps;
export const PreviewCardRoot = PrimitivePreviewCardRoot;

export type PreviewCardTriggerProps = PrimitivePreviewCardTriggerProps;

export const PreviewCardTrigger = React.forwardRef<HTMLButtonElement, PreviewCardTriggerProps>(
  function PreviewCardTrigger({ className, ...props }, ref) {
    return (
      <PrimitivePreviewCardTrigger
        ref={ref}
        className={cx('kavo-preview-card-trigger', className)}
        {...props}
      />
    );
  },
);

PreviewCardTrigger.displayName = 'PreviewCard.Trigger';

export type PreviewCardPortalProps = PrimitivePreviewCardPortalProps;
export const PreviewCardPortal = PrimitivePreviewCardPortal;

export type PreviewCardPositionerProps = PrimitivePreviewCardPositionerProps;

export const PreviewCardPositioner = React.forwardRef<HTMLDivElement, PreviewCardPositionerProps>(
  function PreviewCardPositioner({ className, ...props }, ref) {
    return (
      <PrimitivePreviewCardPositioner
        ref={ref}
        className={cx('kavo-preview-card-positioner', className)}
        {...props}
      />
    );
  },
);

PreviewCardPositioner.displayName = 'PreviewCard.Positioner';

export type PreviewCardPopupProps = PrimitivePreviewCardPopupProps;

export const PreviewCardPopup = React.forwardRef<HTMLDivElement, PreviewCardPopupProps>(
  function PreviewCardPopup({ className, ...props }, ref) {
    return (
      <PrimitivePreviewCardPopup
        ref={ref}
        className={cx('kavo-preview-card-popup', className)}
        {...props}
      />
    );
  },
);

PreviewCardPopup.displayName = 'PreviewCard.Popup';

export type PreviewCardArrowProps = PrimitivePreviewCardArrowProps;

export const PreviewCardArrow = React.forwardRef<HTMLDivElement, PreviewCardArrowProps>(
  function PreviewCardArrow({ className, ...props }, ref) {
    return (
      <PrimitivePreviewCardArrow
        ref={ref}
        className={cx('kavo-preview-card-arrow', className)}
        {...props}
      />
    );
  },
);

PreviewCardArrow.displayName = 'PreviewCard.Arrow';

export type PreviewCardTitleProps = PrimitivePreviewCardTitleProps;

export const PreviewCardTitle = React.forwardRef<HTMLHeadingElement, PreviewCardTitleProps>(
  function PreviewCardTitle({ className, ...props }, ref) {
    return (
      <PrimitivePreviewCardTitle
        ref={ref}
        className={cx('kavo-preview-card-title', className)}
        {...props}
      />
    );
  },
);

PreviewCardTitle.displayName = 'PreviewCard.Title';

export type PreviewCardDescriptionProps = PrimitivePreviewCardDescriptionProps;

export const PreviewCardDescription = React.forwardRef<
  HTMLParagraphElement,
  PreviewCardDescriptionProps
>(function PreviewCardDescription({ className, ...props }, ref) {
  return (
    <PrimitivePreviewCardDescription
      ref={ref}
      className={cx('kavo-preview-card-description', className)}
      {...props}
    />
  );
});

PreviewCardDescription.displayName = 'PreviewCard.Description';

export const PreviewCard = {
  Root: PreviewCardRoot,
  Trigger: PreviewCardTrigger,
  Portal: PreviewCardPortal,
  Positioner: PreviewCardPositioner,
  Popup: PreviewCardPopup,
  Arrow: PreviewCardArrow,
  Title: PreviewCardTitle,
  Description: PreviewCardDescription,
};
