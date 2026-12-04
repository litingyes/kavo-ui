import { someTrue, type DataAttributes } from '@kavo-ui/core';
import {
  getCheckboxGroupParentState,
  getCheckboxGroupRootProps,
  getCheckboxIndicatorProps,
  getCheckboxInputProps,
  getCheckboxRootProps,
  isCheckboxGroupChecked,
  toggleCheckboxGroupAll,
  toggleCheckboxGroupValue,
  type CheckboxState,
} from '@kavo-ui/primitives';
import * as React from 'react';
import { useComposedRefs, useControllableState, useStableId } from '../../runtime';
import { useFieldContext } from '../field/context';
import {
  CheckboxContext,
  CheckboxGroupContext,
  useCheckboxContext,
  type CheckboxContextValue,
  type CheckboxGroupContextValue,
} from './context';

const EMPTY_VALUES: string[] = [];

export interface CheckboxGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'>, DataAttributes {
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  allValues?: string[];
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  invalid?: boolean;
  name?: string;
}

export const CheckboxGroup = React.forwardRef<HTMLDivElement, CheckboxGroupProps>(
  function CheckboxGroup(
    {
      value,
      defaultValue = EMPTY_VALUES,
      onValueChange,
      allValues,
      disabled = false,
      readOnly = false,
      required = false,
      invalid,
      name,
      'aria-labelledby': ariaLabelledBy,
      ...props
    },
    ref,
  ) {
    const field = useFieldContext();
    const [values, setValues] = useControllableState({
      value,
      defaultValue,
      onChange: onValueChange,
      name: 'CheckboxGroup',
    });

    const resolvedDisabled = someTrue(disabled, field?.disabled);
    const resolvedReadOnly = someTrue(readOnly, field?.readOnly);
    const resolvedRequired = someTrue(required, field?.required);
    const resolvedInvalid = invalid ?? field?.invalid ?? false;

    const context = React.useMemo<CheckboxGroupContextValue>(
      () => ({
        values,
        allValues,
        toggleValue: (currentValue, checked) => {
          if (resolvedReadOnly) return;
          setValues((previous) => toggleCheckboxGroupValue(previous, currentValue, checked));
        },
        toggleAll: (checked) => {
          if (resolvedReadOnly || !allValues) return;
          setValues((previous) => toggleCheckboxGroupAll(previous, allValues, checked));
        },
        disabled: resolvedDisabled,
        readOnly: resolvedReadOnly,
        required: resolvedRequired,
        invalid: resolvedInvalid,
        name: name ?? field?.name,
      }),
      [
        values,
        allValues,
        resolvedReadOnly,
        resolvedDisabled,
        resolvedRequired,
        resolvedInvalid,
        name,
        field?.name,
        setValues,
      ],
    );

    return (
      <CheckboxGroupContext.Provider value={context}>
        <div
          ref={ref}
          {...getCheckboxGroupRootProps({
            values,
            allValues,
            disabled: resolvedDisabled,
            readOnly: resolvedReadOnly,
            required: resolvedRequired,
            invalid: resolvedInvalid,
            labelId: ariaLabelledBy,
          })}
          {...props}
        />
      </CheckboxGroupContext.Provider>
    );
  },
);

CheckboxGroup.displayName = 'CheckboxGroup';

export interface CheckboxRootProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'onChange'>, DataAttributes {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  indeterminate?: boolean;
  value?: string;
  parent?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  invalid?: boolean;
  name?: string;
  uncheckedValue?: string;
  id?: string;
  inputRef?: React.Ref<HTMLInputElement>;
}

export const CheckboxRoot = React.forwardRef<HTMLSpanElement, CheckboxRootProps>(
  function CheckboxRoot(
    {
      checked: controlledChecked,
      defaultChecked = false,
      onCheckedChange,
      indeterminate = false,
      value = '',
      parent = false,
      disabled = false,
      readOnly = false,
      required = false,
      invalid,
      name,
      uncheckedValue,
      id,
      inputRef,
      children,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref,
  ) {
    const field = useFieldContext();
    const group = React.useContext(CheckboxGroupContext);
    const generatedId = useStableId(id);
    const inputId = id ?? (group ? generatedId : (field?.ids.controlId ?? generatedId));
    const inputElementRef = React.useRef<HTMLInputElement>(null);
    const mergedInputRef = useComposedRefs(inputRef, inputElementRef);

    const [standaloneChecked, setStandaloneChecked] = useControllableState({
      value: controlledChecked,
      defaultValue: defaultChecked,
      onChange: onCheckedChange,
      name: 'Checkbox',
    });

    const groupParent = group ? getCheckboxGroupParentState(group.values, group.allValues) : null;
    const checked = parent
      ? (groupParent?.checked ?? false)
      : group
        ? isCheckboxGroupChecked(group.values, value)
        : standaloneChecked;
    const resolvedIndeterminate = parent ? (groupParent?.indeterminate ?? false) : indeterminate;

    const resolvedDisabled = someTrue(disabled, group?.disabled, field?.disabled);
    const resolvedReadOnly = someTrue(readOnly, group?.readOnly, field?.readOnly);
    const resolvedRequired = someTrue(required, group?.required, field?.required);
    const resolvedInvalid = invalid ?? group?.invalid ?? field?.invalid ?? false;
    const resolvedName = name ?? group?.name ?? field?.name;

    const state = React.useMemo<CheckboxState>(
      () => ({
        checked,
        indeterminate: resolvedIndeterminate,
        disabled: resolvedDisabled,
        readOnly: resolvedReadOnly,
        required: resolvedRequired,
        invalid: resolvedInvalid,
        field,
      }),
      [
        checked,
        resolvedIndeterminate,
        resolvedDisabled,
        resolvedReadOnly,
        resolvedRequired,
        resolvedInvalid,
        field,
      ],
    );

    React.useEffect(() => {
      if (inputElementRef.current) {
        inputElementRef.current.indeterminate = resolvedIndeterminate;
      }
    }, [resolvedIndeterminate]);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
      if (resolvedReadOnly) return;
      const next = event.target.checked;
      if (parent) {
        group?.toggleAll(next);
      } else if (group) {
        group.toggleValue(value, next);
      } else {
        setStandaloneChecked(next);
      }
    };

    const context = React.useMemo<CheckboxContextValue>(
      () => ({ state, inputId }),
      [state, inputId],
    );

    return (
      <CheckboxContext.Provider value={context}>
        <span ref={ref} {...getCheckboxRootProps(state)} {...props}>
          <input
            ref={mergedInputRef}
            id={inputId}
            {...getCheckboxInputProps(state)}
            {...(ariaLabel === undefined ? {} : { 'aria-label': ariaLabel })}
            {...(ariaLabelledBy === undefined ? {} : { 'aria-labelledby': ariaLabelledBy })}
            {...(ariaDescribedBy === undefined ? {} : { 'aria-describedby': ariaDescribedBy })}
            name={resolvedName}
            value={value || undefined}
            checked={checked}
            onChange={handleChange}
          />
          {uncheckedValue !== undefined && resolvedName ? (
            <input type="hidden" name={resolvedName} value={uncheckedValue} disabled={checked} />
          ) : null}
          {children}
        </span>
      </CheckboxContext.Provider>
    );
  },
);

CheckboxRoot.displayName = 'Checkbox.Root';

export interface CheckboxIndicatorProps
  extends React.HTMLAttributes<HTMLSpanElement>, DataAttributes {}

export const CheckboxIndicator = React.forwardRef<HTMLSpanElement, CheckboxIndicatorProps>(
  function CheckboxIndicator(props, ref) {
    const { state } = useCheckboxContext('Checkbox.Indicator');
    return <span ref={ref} {...getCheckboxIndicatorProps(state)} {...props} />;
  },
);

CheckboxIndicator.displayName = 'Checkbox.Indicator';

export const Checkbox = {
  Root: CheckboxRoot,
  Indicator: CheckboxIndicator,
};
