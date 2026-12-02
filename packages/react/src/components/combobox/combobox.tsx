import {
  ComboboxClear as PrimitiveComboboxClear,
  ComboboxEmpty as PrimitiveComboboxEmpty,
  ComboboxGroup as PrimitiveComboboxGroup,
  ComboboxGroupLabel as PrimitiveComboboxGroupLabel,
  ComboboxInput as PrimitiveComboboxInput,
  ComboboxItem as PrimitiveComboboxItem,
  ComboboxLabel as PrimitiveComboboxLabel,
  ComboboxList as PrimitiveComboboxList,
  ComboboxPopup as PrimitiveComboboxPopup,
  ComboboxPortal as PrimitiveComboboxPortal,
  ComboboxPositioner as PrimitiveComboboxPositioner,
  ComboboxRoot as PrimitiveComboboxRoot,
  ComboboxSeparator as PrimitiveComboboxSeparator,
  ComboboxTrigger as PrimitiveComboboxTrigger,
  type ComboboxClearProps as PrimitiveComboboxClearProps,
  type ComboboxEmptyProps as PrimitiveComboboxEmptyProps,
  type ComboboxGroupLabelProps as PrimitiveComboboxGroupLabelProps,
  type ComboboxGroupProps as PrimitiveComboboxGroupProps,
  type ComboboxInputProps as PrimitiveComboboxInputProps,
  type ComboboxItemProps as PrimitiveComboboxItemProps,
  type ComboboxLabelProps as PrimitiveComboboxLabelProps,
  type ComboboxListProps as PrimitiveComboboxListProps,
  type ComboboxPopupProps as PrimitiveComboboxPopupProps,
  type ComboboxPortalProps as PrimitiveComboboxPortalProps,
  type ComboboxPositionerProps as PrimitiveComboboxPositionerProps,
  type ComboboxRootProps as PrimitiveComboboxRootProps,
  type ComboboxSeparatorProps as PrimitiveComboboxSeparatorProps,
  type ComboboxTriggerProps as PrimitiveComboboxTriggerProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type ComboboxRootProps = PrimitiveComboboxRootProps;
export const ComboboxRoot = PrimitiveComboboxRoot;

export type ComboboxLabelProps = PrimitiveComboboxLabelProps;

export const ComboboxLabel = React.forwardRef<HTMLLabelElement, ComboboxLabelProps>(
  function ComboboxLabel({ className, ...props }, ref) {
    return (
      <PrimitiveComboboxLabel
        ref={ref}
        className={cx('kavo-combobox-label', className)}
        {...props}
      />
    );
  },
);

ComboboxLabel.displayName = 'Combobox.Label';

export type ComboboxInputProps = PrimitiveComboboxInputProps;

export const ComboboxInput = React.forwardRef<HTMLInputElement, ComboboxInputProps>(
  function ComboboxInput({ className, ...props }, ref) {
    return (
      <PrimitiveComboboxInput
        ref={ref}
        className={cx('kavo-combobox-input', className)}
        {...props}
      />
    );
  },
);

ComboboxInput.displayName = 'Combobox.Input';

export type ComboboxTriggerProps = PrimitiveComboboxTriggerProps;

export const ComboboxTrigger = React.forwardRef<HTMLButtonElement, ComboboxTriggerProps>(
  function ComboboxTrigger({ className, ...props }, ref) {
    return (
      <PrimitiveComboboxTrigger
        ref={ref}
        className={cx('kavo-combobox-trigger', className)}
        {...props}
      />
    );
  },
);

ComboboxTrigger.displayName = 'Combobox.Trigger';

export type ComboboxClearProps = PrimitiveComboboxClearProps;

export const ComboboxClear = React.forwardRef<HTMLButtonElement, ComboboxClearProps>(
  function ComboboxClear({ className, ...props }, ref) {
    return (
      <PrimitiveComboboxClear
        ref={ref}
        className={cx('kavo-combobox-clear', className)}
        {...props}
      />
    );
  },
);

ComboboxClear.displayName = 'Combobox.Clear';

export type ComboboxPortalProps = PrimitiveComboboxPortalProps;
export const ComboboxPortal = PrimitiveComboboxPortal;

export type ComboboxPositionerProps = PrimitiveComboboxPositionerProps;

export const ComboboxPositioner = React.forwardRef<HTMLDivElement, ComboboxPositionerProps>(
  function ComboboxPositioner({ className, ...props }, ref) {
    return (
      <PrimitiveComboboxPositioner
        ref={ref}
        className={cx('kavo-combobox-positioner', className)}
        {...props}
      />
    );
  },
);

ComboboxPositioner.displayName = 'Combobox.Positioner';

export type ComboboxPopupProps = PrimitiveComboboxPopupProps;

export const ComboboxPopup = React.forwardRef<HTMLDivElement, ComboboxPopupProps>(
  function ComboboxPopup({ className, ...props }, ref) {
    return (
      <PrimitiveComboboxPopup
        ref={ref}
        className={cx('kavo-combobox-popup', className)}
        {...props}
      />
    );
  },
);

ComboboxPopup.displayName = 'Combobox.Popup';

export type ComboboxListProps = PrimitiveComboboxListProps;

export const ComboboxList = React.forwardRef<HTMLDivElement, ComboboxListProps>(
  function ComboboxList({ className, ...props }, ref) {
    return (
      <PrimitiveComboboxList ref={ref} className={cx('kavo-combobox-list', className)} {...props} />
    );
  },
);

ComboboxList.displayName = 'Combobox.List';

export type ComboboxItemProps = PrimitiveComboboxItemProps;

export const ComboboxItem = React.forwardRef<HTMLDivElement, ComboboxItemProps>(
  function ComboboxItem({ className, ...props }, ref) {
    return (
      <PrimitiveComboboxItem ref={ref} className={cx('kavo-combobox-item', className)} {...props} />
    );
  },
);

ComboboxItem.displayName = 'Combobox.Item';

export type ComboboxEmptyProps = PrimitiveComboboxEmptyProps;

export const ComboboxEmpty = React.forwardRef<HTMLDivElement, ComboboxEmptyProps>(
  function ComboboxEmpty({ className, ...props }, ref) {
    return (
      <PrimitiveComboboxEmpty
        ref={ref}
        className={cx('kavo-combobox-empty', className)}
        {...props}
      />
    );
  },
);

ComboboxEmpty.displayName = 'Combobox.Empty';

export type ComboboxGroupProps = PrimitiveComboboxGroupProps;

export const ComboboxGroup = React.forwardRef<HTMLDivElement, ComboboxGroupProps>(
  function ComboboxGroup({ className, ...props }, ref) {
    return (
      <PrimitiveComboboxGroup
        ref={ref}
        className={cx('kavo-combobox-group', className)}
        {...props}
      />
    );
  },
);

ComboboxGroup.displayName = 'Combobox.Group';

export type ComboboxGroupLabelProps = PrimitiveComboboxGroupLabelProps;

export const ComboboxGroupLabel = React.forwardRef<HTMLDivElement, ComboboxGroupLabelProps>(
  function ComboboxGroupLabel({ className, ...props }, ref) {
    return (
      <PrimitiveComboboxGroupLabel
        ref={ref}
        className={cx('kavo-combobox-group-label', className)}
        {...props}
      />
    );
  },
);

ComboboxGroupLabel.displayName = 'Combobox.GroupLabel';

export type ComboboxSeparatorProps = PrimitiveComboboxSeparatorProps;

export const ComboboxSeparator = React.forwardRef<HTMLDivElement, ComboboxSeparatorProps>(
  function ComboboxSeparator({ className, ...props }, ref) {
    return (
      <PrimitiveComboboxSeparator
        ref={ref}
        className={cx('kavo-combobox-separator', className)}
        {...props}
      />
    );
  },
);

ComboboxSeparator.displayName = 'Combobox.Separator';

export const Combobox = {
  Root: ComboboxRoot,
  Label: ComboboxLabel,
  Input: ComboboxInput,
  Trigger: ComboboxTrigger,
  Clear: ComboboxClear,
  Portal: ComboboxPortal,
  Positioner: ComboboxPositioner,
  Popup: ComboboxPopup,
  List: ComboboxList,
  Item: ComboboxItem,
  Empty: ComboboxEmpty,
  Group: ComboboxGroup,
  GroupLabel: ComboboxGroupLabel,
  Separator: ComboboxSeparator,
};
