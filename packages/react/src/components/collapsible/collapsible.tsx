import {
  CollapsiblePanel as PrimitiveCollapsiblePanel,
  CollapsibleRoot as PrimitiveCollapsibleRoot,
  CollapsibleTrigger as PrimitiveCollapsibleTrigger,
  type CollapsiblePanelProps as PrimitiveCollapsiblePanelProps,
  type CollapsibleRootProps as PrimitiveCollapsibleRootProps,
  type CollapsibleTriggerProps as PrimitiveCollapsibleTriggerProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type CollapsibleRootProps = PrimitiveCollapsibleRootProps;

export const CollapsibleRoot = React.forwardRef<HTMLDivElement, CollapsibleRootProps>(
  function CollapsibleRoot({ className, ...props }, ref) {
    return (
      <PrimitiveCollapsibleRoot
        ref={ref}
        className={cx('kavo-collapsible', className)}
        {...props}
      />
    );
  },
);

CollapsibleRoot.displayName = 'Collapsible.Root';

export type CollapsibleTriggerProps = PrimitiveCollapsibleTriggerProps;

export const CollapsibleTrigger = React.forwardRef<HTMLButtonElement, CollapsibleTriggerProps>(
  function CollapsibleTrigger({ className, ...props }, ref) {
    return (
      <PrimitiveCollapsibleTrigger
        ref={ref}
        className={cx('kavo-collapsible-trigger', className)}
        {...props}
      />
    );
  },
);

CollapsibleTrigger.displayName = 'Collapsible.Trigger';

export type CollapsiblePanelProps = PrimitiveCollapsiblePanelProps;

export const CollapsiblePanel = React.forwardRef<HTMLDivElement, CollapsiblePanelProps>(
  function CollapsiblePanel({ className, ...props }, ref) {
    return (
      <PrimitiveCollapsiblePanel
        ref={ref}
        className={cx('kavo-collapsible-panel', className)}
        {...props}
      />
    );
  },
);

CollapsiblePanel.displayName = 'Collapsible.Panel';

export const Collapsible = {
  Root: CollapsibleRoot,
  Trigger: CollapsibleTrigger,
  Panel: CollapsiblePanel,
};
