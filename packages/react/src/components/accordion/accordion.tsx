import {
  AccordionHeader as PrimitiveAccordionHeader,
  AccordionItem as PrimitiveAccordionItem,
  AccordionPanel as PrimitiveAccordionPanel,
  AccordionRoot as PrimitiveAccordionRoot,
  AccordionTrigger as PrimitiveAccordionTrigger,
  type AccordionHeaderProps as PrimitiveAccordionHeaderProps,
  type AccordionItemProps as PrimitiveAccordionItemProps,
  type AccordionPanelProps as PrimitiveAccordionPanelProps,
  type AccordionRootProps as PrimitiveAccordionRootProps,
  type AccordionTriggerProps as PrimitiveAccordionTriggerProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type AccordionRootProps = PrimitiveAccordionRootProps;

export const AccordionRoot = React.forwardRef<HTMLDivElement, AccordionRootProps>(
  function AccordionRoot({ className, ...props }, ref) {
    return (
      <PrimitiveAccordionRoot ref={ref} className={cx('kavo-accordion', className)} {...props} />
    );
  },
);

AccordionRoot.displayName = 'Accordion.Root';

export type AccordionItemProps = PrimitiveAccordionItemProps;

export const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  function AccordionItem({ className, ...props }, ref) {
    return (
      <PrimitiveAccordionItem
        ref={ref}
        className={cx('kavo-accordion-item', className)}
        {...props}
      />
    );
  },
);

AccordionItem.displayName = 'Accordion.Item';

export type AccordionHeaderProps = PrimitiveAccordionHeaderProps;

export const AccordionHeader = React.forwardRef<HTMLHeadingElement, AccordionHeaderProps>(
  function AccordionHeader({ className, ...props }, ref) {
    return (
      <PrimitiveAccordionHeader
        ref={ref}
        className={cx('kavo-accordion-header', className)}
        {...props}
      />
    );
  },
);

AccordionHeader.displayName = 'Accordion.Header';

export type AccordionTriggerProps = PrimitiveAccordionTriggerProps;

export const AccordionTrigger = React.forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  function AccordionTrigger({ className, ...props }, ref) {
    return (
      <PrimitiveAccordionTrigger
        ref={ref}
        className={cx('kavo-accordion-trigger', className)}
        {...props}
      />
    );
  },
);

AccordionTrigger.displayName = 'Accordion.Trigger';

export type AccordionPanelProps = PrimitiveAccordionPanelProps;

export const AccordionPanel = React.forwardRef<HTMLDivElement, AccordionPanelProps>(
  function AccordionPanel({ className, ...props }, ref) {
    return (
      <PrimitiveAccordionPanel
        ref={ref}
        className={cx('kavo-accordion-panel', className)}
        {...props}
      />
    );
  },
);

AccordionPanel.displayName = 'Accordion.Panel';

export const Accordion = {
  Root: AccordionRoot,
  Item: AccordionItem,
  Header: AccordionHeader,
  Trigger: AccordionTrigger,
  Panel: AccordionPanel,
};
