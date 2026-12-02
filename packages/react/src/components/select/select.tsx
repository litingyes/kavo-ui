import {
  SelectGroup as PrimitiveSelectGroup,
  SelectGroupLabel as PrimitiveSelectGroupLabel,
  SelectIcon as PrimitiveSelectIcon,
  SelectItem as PrimitiveSelectItem,
  SelectItemIndicator as PrimitiveSelectItemIndicator,
  SelectPopup as PrimitiveSelectPopup,
  SelectPortal as PrimitiveSelectPortal,
  SelectPositioner as PrimitiveSelectPositioner,
  SelectRoot as PrimitiveSelectRoot,
  SelectSeparator as PrimitiveSelectSeparator,
  SelectTrigger as PrimitiveSelectTrigger,
  SelectValue as PrimitiveSelectValue,
  type SelectGroupLabelProps as PrimitiveSelectGroupLabelProps,
  type SelectGroupProps as PrimitiveSelectGroupProps,
  type SelectIconProps as PrimitiveSelectIconProps,
  type SelectItemIndicatorProps as PrimitiveSelectItemIndicatorProps,
  type SelectItemProps as PrimitiveSelectItemProps,
  type SelectPopupProps as PrimitiveSelectPopupProps,
  type SelectPortalProps as PrimitiveSelectPortalProps,
  type SelectPositionerProps as PrimitiveSelectPositionerProps,
  type SelectRootProps as PrimitiveSelectRootProps,
  type SelectSeparatorProps as PrimitiveSelectSeparatorProps,
  type SelectTriggerProps as PrimitiveSelectTriggerProps,
  type SelectValueProps as PrimitiveSelectValueProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type SelectRootProps = PrimitiveSelectRootProps;
export const SelectRoot = PrimitiveSelectRoot;

export type SelectTriggerProps = PrimitiveSelectTriggerProps;

export const SelectTrigger = React.forwardRef<HTMLButtonElement, SelectTriggerProps>(
  function SelectTrigger({ className, ...props }, ref) {
    return (
      <PrimitiveSelectTrigger
        ref={ref}
        className={cx('kavo-select-trigger', className)}
        {...props}
      />
    );
  },
);

SelectTrigger.displayName = 'Select.Trigger';

export type SelectValueProps = PrimitiveSelectValueProps;

export const SelectValue = React.forwardRef<HTMLSpanElement, SelectValueProps>(function SelectValue(
  { className, ...props },
  ref,
) {
  return (
    <PrimitiveSelectValue ref={ref} className={cx('kavo-select-value', className)} {...props} />
  );
});

SelectValue.displayName = 'Select.Value';

export type SelectIconProps = PrimitiveSelectIconProps;

export const SelectIcon = React.forwardRef<HTMLSpanElement, SelectIconProps>(function SelectIcon(
  { className, ...props },
  ref,
) {
  return <PrimitiveSelectIcon ref={ref} className={cx('kavo-select-icon', className)} {...props} />;
});

SelectIcon.displayName = 'Select.Icon';

export type SelectPortalProps = PrimitiveSelectPortalProps;
export const SelectPortal = PrimitiveSelectPortal;

export type SelectPositionerProps = PrimitiveSelectPositionerProps;

export const SelectPositioner = React.forwardRef<HTMLDivElement, SelectPositionerProps>(
  function SelectPositioner({ className, ...props }, ref) {
    return (
      <PrimitiveSelectPositioner
        ref={ref}
        className={cx('kavo-select-positioner', className)}
        {...props}
      />
    );
  },
);

SelectPositioner.displayName = 'Select.Positioner';

export type SelectPopupProps = PrimitiveSelectPopupProps;

export const SelectPopup = React.forwardRef<HTMLDivElement, SelectPopupProps>(function SelectPopup(
  { className, ...props },
  ref,
) {
  return (
    <PrimitiveSelectPopup ref={ref} className={cx('kavo-select-popup', className)} {...props} />
  );
});

SelectPopup.displayName = 'Select.Popup';

export type SelectItemProps = PrimitiveSelectItemProps;

export const SelectItem = React.forwardRef<HTMLDivElement, SelectItemProps>(function SelectItem(
  { className, ...props },
  ref,
) {
  return <PrimitiveSelectItem ref={ref} className={cx('kavo-select-item', className)} {...props} />;
});

SelectItem.displayName = 'Select.Item';

export type SelectItemIndicatorProps = PrimitiveSelectItemIndicatorProps;

export const SelectItemIndicator = React.forwardRef<HTMLSpanElement, SelectItemIndicatorProps>(
  function SelectItemIndicator({ className, ...props }, ref) {
    return (
      <PrimitiveSelectItemIndicator
        ref={ref}
        className={cx('kavo-select-item-indicator', className)}
        {...props}
      />
    );
  },
);

SelectItemIndicator.displayName = 'Select.ItemIndicator';

export type SelectGroupProps = PrimitiveSelectGroupProps;

export const SelectGroup = React.forwardRef<HTMLDivElement, SelectGroupProps>(function SelectGroup(
  { className, ...props },
  ref,
) {
  return (
    <PrimitiveSelectGroup ref={ref} className={cx('kavo-select-group', className)} {...props} />
  );
});

SelectGroup.displayName = 'Select.Group';

export type SelectGroupLabelProps = PrimitiveSelectGroupLabelProps;

export const SelectGroupLabel = React.forwardRef<HTMLDivElement, SelectGroupLabelProps>(
  function SelectGroupLabel({ className, ...props }, ref) {
    return (
      <PrimitiveSelectGroupLabel
        ref={ref}
        className={cx('kavo-select-group-label', className)}
        {...props}
      />
    );
  },
);

SelectGroupLabel.displayName = 'Select.GroupLabel';

export type SelectSeparatorProps = PrimitiveSelectSeparatorProps;

export const SelectSeparator = React.forwardRef<HTMLDivElement, SelectSeparatorProps>(
  function SelectSeparator({ className, ...props }, ref) {
    return (
      <PrimitiveSelectSeparator
        ref={ref}
        className={cx('kavo-select-separator', className)}
        {...props}
      />
    );
  },
);

SelectSeparator.displayName = 'Select.Separator';

export const Select = {
  Root: SelectRoot,
  Trigger: SelectTrigger,
  Value: SelectValue,
  Icon: SelectIcon,
  Portal: SelectPortal,
  Positioner: SelectPositioner,
  Popup: SelectPopup,
  Item: SelectItem,
  ItemIndicator: SelectItemIndicator,
  Group: SelectGroup,
  GroupLabel: SelectGroupLabel,
  Separator: SelectSeparator,
};
