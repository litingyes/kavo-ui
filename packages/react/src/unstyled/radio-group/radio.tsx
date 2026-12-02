import { someTrue, type DataAttributes } from '@kavo-ui/core';
import {
  getFieldDescribedBy,
  getRadioGroupRootProps,
  getRadioIndicatorProps,
  getRadioInputProps,
  getRadioRootProps,
  type RadioState,
} from '@kavo-ui/primitives';
import * as React from 'react';
import { useComposedRefs, useControllableState, useStableId } from '../../runtime';
import { useFieldContext } from '../field/context';
import {
  RadioContext,
  RadioGroupContext,
  useRadioContext,
  type RadioContextValue,
  type RadioGroupContextValue,
} from './context';

export interface RadioGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'>, DataAttributes {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  invalid?: boolean;
}

export const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(function RadioGroup(
  {
    value,
    defaultValue = '',
    onValueChange,
    name,
    disabled = false,
    readOnly = false,
    required = false,
    invalid,
    'aria-labelledby': ariaLabelledBy,
    ...props
  },
  ref,
) {
  const field = useFieldContext();
  const generatedName = useStableId();
  const [currentValue, setValue] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
    name: 'RadioGroup',
  });

  const resolvedDisabled = someTrue(disabled, field?.disabled);
  const resolvedReadOnly = someTrue(readOnly, field?.readOnly);
  const resolvedRequired = someTrue(required, field?.required);
  const resolvedInvalid = invalid ?? field?.invalid ?? false;
  const describedBy = getFieldDescribedBy(field);

  const context = React.useMemo<RadioGroupContextValue>(
    () => ({
      value: currentValue || null,
      setValue,
      disabled: resolvedDisabled,
      readOnly: resolvedReadOnly,
      required: resolvedRequired,
      invalid: resolvedInvalid,
      name: name ?? field?.name ?? generatedName,
    }),
    [
      currentValue,
      setValue,
      resolvedDisabled,
      resolvedReadOnly,
      resolvedRequired,
      resolvedInvalid,
      name,
      field?.name,
      generatedName,
    ],
  );

  return (
    <RadioGroupContext.Provider value={context}>
      <div
        ref={ref}
        {...getRadioGroupRootProps({
          value: currentValue || null,
          disabled: resolvedDisabled,
          readOnly: resolvedReadOnly,
          required: resolvedRequired,
          invalid: resolvedInvalid,
          labelId: ariaLabelledBy,
          describedBy,
        })}
        {...props}
      />
    </RadioGroupContext.Provider>
  );
});

RadioGroup.displayName = 'RadioGroup';

export interface RadioRootProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'onChange'>, DataAttributes {
  value: string;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  invalid?: boolean;
  id?: string;
  inputRef?: React.Ref<HTMLInputElement>;
}

export const RadioRoot = React.forwardRef<HTMLSpanElement, RadioRootProps>(function RadioRoot(
  {
    value,
    disabled = false,
    readOnly = false,
    required = false,
    invalid,
    id,
    inputRef,
    children,
    ...props
  },
  ref,
) {
  const field = useFieldContext();
  const group = useRadioContextGroup();
  const generatedId = useStableId(id);
  const inputId = id ?? generatedId;
  const inputElementRef = React.useRef<HTMLInputElement>(null);
  const mergedInputRef = useComposedRefs(inputRef, inputElementRef);

  const checked = group?.value === value;
  const resolvedDisabled = someTrue(disabled, group?.disabled, field?.disabled);
  const resolvedReadOnly = someTrue(readOnly, group?.readOnly, field?.readOnly);
  const resolvedRequired = someTrue(required, group?.required, field?.required);
  const resolvedInvalid = invalid ?? group?.invalid ?? field?.invalid ?? false;
  const resolvedName = group?.name ?? field?.name;

  const state = React.useMemo<RadioState>(
    () => ({
      checked,
      disabled: resolvedDisabled,
      readOnly: resolvedReadOnly,
      required: resolvedRequired,
      invalid: resolvedInvalid,
      field,
    }),
    [checked, resolvedDisabled, resolvedReadOnly, resolvedRequired, resolvedInvalid, field],
  );

  const handleChange = (): void => {
    if (resolvedReadOnly) return;
    group?.setValue(value);
    // Keep focus on the newly selected radio across browsers. Firefox can
    // update the checked radio from an arrow key without moving focus.
    inputElementRef.current?.focus();
  };

  const context = React.useMemo<RadioContextValue>(() => ({ state, inputId }), [state, inputId]);

  return (
    <RadioContext.Provider value={context}>
      <span ref={ref} {...getRadioRootProps(state)} {...props}>
        <input
          ref={mergedInputRef}
          id={inputId}
          {...getRadioInputProps(state)}
          name={resolvedName}
          value={value}
          checked={checked}
          onChange={handleChange}
        />
        {children}
      </span>
    </RadioContext.Provider>
  );
});

RadioRoot.displayName = 'Radio.Root';

function useRadioContextGroup(): RadioGroupContextValue | null {
  return React.useContext(RadioGroupContext);
}

export interface RadioIndicatorProps
  extends React.HTMLAttributes<HTMLSpanElement>, DataAttributes {}

export const RadioIndicator = React.forwardRef<HTMLSpanElement, RadioIndicatorProps>(
  function RadioIndicator(props, ref) {
    const { state } = useRadioContext('Radio.Indicator');
    return <span ref={ref} {...getRadioIndicatorProps(state)} {...props} />;
  },
);

RadioIndicator.displayName = 'Radio.Indicator';

export const Radio = {
  Root: RadioRoot,
  Indicator: RadioIndicator,
};
