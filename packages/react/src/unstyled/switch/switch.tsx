import { someTrue, type DataAttributes } from '@kavo-ui/core';
import {
  getSwitchInputProps,
  getSwitchRootProps,
  getSwitchThumbProps,
  type SwitchState,
} from '@kavo-ui/primitives';
import * as React from 'react';
import { useComposedRefs, useControllableState, useStableId } from '../../runtime';
import { useFieldContext } from '../field/context';
import { SwitchContext, useSwitchContext, type SwitchContextValue } from './context';

export interface SwitchRootProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'onChange'>, DataAttributes {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  invalid?: boolean;
  name?: string;
  value?: string;
  uncheckedValue?: string;
  id?: string;
  inputRef?: React.Ref<HTMLInputElement>;
}

export const SwitchRoot = React.forwardRef<HTMLSpanElement, SwitchRootProps>(function SwitchRoot(
  {
    checked: controlledChecked,
    defaultChecked = false,
    onCheckedChange,
    disabled = false,
    readOnly = false,
    required = false,
    invalid,
    name,
    value,
    uncheckedValue,
    id,
    inputRef,
    children,
    ...props
  },
  ref,
) {
  const field = useFieldContext();
  const generatedId = useStableId(id);
  const inputId = id ?? field?.ids.controlId ?? generatedId;
  const inputElementRef = React.useRef<HTMLInputElement>(null);
  const mergedInputRef = useComposedRefs(inputRef, inputElementRef);

  const [checked, setChecked] = useControllableState({
    value: controlledChecked,
    defaultValue: defaultChecked,
    onChange: onCheckedChange,
    name: 'Switch',
  });

  const resolvedDisabled = someTrue(disabled, field?.disabled);
  const resolvedReadOnly = someTrue(readOnly, field?.readOnly);
  const resolvedRequired = someTrue(required, field?.required);
  const resolvedInvalid = invalid ?? field?.invalid ?? false;
  const resolvedName = name ?? field?.name;

  const state = React.useMemo<SwitchState>(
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

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    if (resolvedReadOnly) return;
    setChecked(event.target.checked);
  };

  const context = React.useMemo<SwitchContextValue>(() => ({ state }), [state]);

  return (
    <SwitchContext.Provider value={context}>
      <span ref={ref} {...getSwitchRootProps(state)} {...props}>
        <input
          ref={mergedInputRef}
          id={inputId}
          {...getSwitchInputProps(state)}
          name={resolvedName}
          value={value}
          checked={checked}
          onChange={handleChange}
        />
        {uncheckedValue !== undefined && resolvedName ? (
          <input type="hidden" name={resolvedName} value={uncheckedValue} disabled={checked} />
        ) : null}
        {children}
      </span>
    </SwitchContext.Provider>
  );
});

SwitchRoot.displayName = 'Switch.Root';

export interface SwitchThumbProps extends React.HTMLAttributes<HTMLSpanElement>, DataAttributes {}

export const SwitchThumb = React.forwardRef<HTMLSpanElement, SwitchThumbProps>(
  function SwitchThumb(props, ref) {
    const { state } = useSwitchContext('Switch.Thumb');
    return <span ref={ref} {...getSwitchThumbProps(state)} {...props} />;
  },
);

SwitchThumb.displayName = 'Switch.Thumb';

export const Switch = {
  Root: SwitchRoot,
  Thumb: SwitchThumb,
};
