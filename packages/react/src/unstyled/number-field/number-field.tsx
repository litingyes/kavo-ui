import type { DataAttributes } from '@kavo-ui/core';
import {
  clampNumberFieldValue,
  getNumberFieldDecrementProps,
  getNumberFieldGroupProps,
  getNumberFieldIncrementProps,
  getNumberFieldInputKeyDownHandler,
  getNumberFieldInputProps,
  getNumberFieldRootProps,
  getNumberFieldScrubAreaCursorProps,
  getNumberFieldScrubAreaProps,
  stepNumberFieldValue,
  type NumberFieldState,
} from '@kavo-ui/primitives';
import * as React from 'react';
import { composeEventHandlers } from '@kavo-ui/core';
import { getFieldDescribedBy } from '@kavo-ui/primitives';
import { useComposedRefs } from '../../runtime';
import { useFieldContext } from '../field/context';
import { NumberFieldContext, useNumberFieldContext, type NumberFieldContextValue } from './context';

export interface NumberFieldRootProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'>, DataAttributes {
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  largeStep?: number;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  invalid?: boolean;
  format?: (value: number) => string;
}

export const NumberFieldRoot = React.forwardRef<HTMLDivElement, NumberFieldRootProps>(
  function NumberFieldRoot(
    {
      value,
      defaultValue = null,
      onValueChange,
      min,
      max,
      step = 1,
      largeStep,
      disabled = false,
      readOnly = false,
      required = false,
      invalid = false,
      format,
      ...props
    },
    ref,
  ) {
    const field = useFieldContext();
    const [uncontrolled, setUncontrolled] = React.useState<number | null>(defaultValue);
    const currentValue = value === undefined ? uncontrolled : value;
    const resolvedDisabled = Boolean(disabled || field?.disabled);
    const resolvedReadOnly = Boolean(readOnly || field?.readOnly);
    const resolvedRequired = Boolean(required || field?.required);
    const resolvedInvalid = Boolean(invalid || field?.invalid);

    const setValue = React.useCallback(
      (next: number | null) => {
        if (value === undefined) setUncontrolled(next);
        onValueChange?.(next);
      },
      [value, onValueChange],
    );

    const state = React.useMemo<NumberFieldState>(
      () => ({
        value: currentValue,
        min,
        max,
        step,
        largeStep,
        disabled: resolvedDisabled,
        readOnly: resolvedReadOnly,
        required: resolvedRequired,
        invalid: resolvedInvalid,
      }),
      [
        currentValue,
        min,
        max,
        step,
        largeStep,
        resolvedDisabled,
        resolvedReadOnly,
        resolvedRequired,
        resolvedInvalid,
      ],
    );

    const context = React.useMemo<NumberFieldContextValue>(
      () => ({ state, setValue, format }),
      [state, setValue, format],
    );

    return (
      <NumberFieldContext.Provider value={context}>
        <div ref={ref} {...getNumberFieldRootProps(state)} {...props} />
      </NumberFieldContext.Provider>
    );
  },
);

NumberFieldRoot.displayName = 'NumberField.Root';

export interface NumberFieldGroupProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const NumberFieldGroup = React.forwardRef<HTMLDivElement, NumberFieldGroupProps>(
  function NumberFieldGroup(props, ref) {
    return <div ref={ref} {...getNumberFieldGroupProps()} {...props} />;
  },
);

NumberFieldGroup.displayName = 'NumberField.Group';

export interface NumberFieldInputProps
  extends
    Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue'>,
    DataAttributes {
  name?: string;
  format?: (value: number) => string;
}

export const NumberFieldInput = React.forwardRef<HTMLInputElement, NumberFieldInputProps>(
  function NumberFieldInput({ name, format, onFocus, onBlur, onKeyDown, onChange, ...props }, ref) {
    const field = useFieldContext();
    const { state, setValue, format: rootFormat } = useNumberFieldContext('NumberField.Input');
    const inputRef = React.useRef<HTMLInputElement>(null);
    const mergedRef = useComposedRefs(ref, inputRef);
    const [text, setText] = React.useState(state.value === null ? '' : String(state.value));
    const [focused, setFocused] = React.useState(false);

    React.useEffect(() => {
      if (!focused) setText(state.value === null ? '' : String(state.value));
    }, [state.value, focused]);

    const commit = (raw: string) => {
      const trimmed = raw.trim();
      if (trimmed === '') {
        setValue(null);
        setText('');
        return;
      }
      const parsed = Number(trimmed);
      if (!Number.isFinite(parsed)) {
        setText(state.value === null ? '' : String(state.value));
        return;
      }
      const next = clampNumberFieldValue(state, parsed);
      setValue(next);
      setText(String(next));
    };

    const keyDown = getNumberFieldInputKeyDownHandler(state, (next) => {
      setValue(next);
      setText(String(next));
    });

    return (
      <input
        ref={mergedRef}
        {...getNumberFieldInputProps(state, {
          id: props.id ?? field?.ids.controlId,
          name: name ?? field?.name,
          describedBy: getFieldDescribedBy(field),
          valueText: state.value === null ? undefined : (format ?? rootFormat)?.(state.value),
        })}
        value={text}
        onChange={(event) => {
          onChange?.(event);
          setText(event.currentTarget.value);
        }}
        onFocus={composeEventHandlers(onFocus, () => setFocused(true))}
        onBlur={composeEventHandlers(onBlur, () => {
          setFocused(false);
          commit(text);
        })}
        onKeyDown={composeEventHandlers(onKeyDown, (event) => {
          if (event.key === 'Enter') {
            commit(text);
            return;
          }
          keyDown(event);
        })}
        {...props}
      />
    );
  },
);

NumberFieldInput.displayName = 'NumberField.Input';

export interface NumberFieldDecrementProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>, DataAttributes {}

export const NumberFieldDecrement = React.forwardRef<HTMLButtonElement, NumberFieldDecrementProps>(
  function NumberFieldDecrement(props, ref) {
    const { state, setValue } = useNumberFieldContext('NumberField.Decrement');
    return (
      <button
        ref={ref}
        {...getNumberFieldDecrementProps(state)}
        onClick={() => setValue(stepNumberFieldValue(state, state.value, -1))}
        {...props}
      />
    );
  },
);

NumberFieldDecrement.displayName = 'NumberField.Decrement';

export interface NumberFieldIncrementProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>, DataAttributes {}

export const NumberFieldIncrement = React.forwardRef<HTMLButtonElement, NumberFieldIncrementProps>(
  function NumberFieldIncrement(props, ref) {
    const { state, setValue } = useNumberFieldContext('NumberField.Increment');
    return (
      <button
        ref={ref}
        {...getNumberFieldIncrementProps(state)}
        onClick={() => setValue(stepNumberFieldValue(state, state.value, 1))}
        {...props}
      />
    );
  },
);

NumberFieldIncrement.displayName = 'NumberField.Increment';

export interface NumberFieldScrubAreaProps
  extends React.HTMLAttributes<HTMLSpanElement>, DataAttributes {}

export const NumberFieldScrubArea = React.forwardRef<HTMLSpanElement, NumberFieldScrubAreaProps>(
  function NumberFieldScrubArea({ children, ...props }, ref) {
    const { state, setValue } = useNumberFieldContext('NumberField.ScrubArea');

    return (
      <span
        ref={ref}
        {...getNumberFieldScrubAreaProps(state)}
        onPointerDown={(event) => {
          if (state.disabled || state.readOnly) return;
          const startX = event.clientX;
          const startValue = state.value ?? 0;
          const step = state.step ?? 1;
          const handleMove = (moveEvent: PointerEvent) => {
            const delta = Math.round((startX - moveEvent.clientX) / 4) * step;
            setValue(clampNumberFieldValue(state, startValue + delta));
          };
          const handleUp = () => {
            window.removeEventListener('pointermove', handleMove);
            window.removeEventListener('pointerup', handleUp);
          };
          window.addEventListener('pointermove', handleMove);
          window.addEventListener('pointerup', handleUp);
        }}
        {...props}
      >
        {children}
      </span>
    );
  },
);

NumberFieldScrubArea.displayName = 'NumberField.ScrubArea';

export interface NumberFieldScrubAreaCursorProps
  extends React.HTMLAttributes<HTMLSpanElement>, DataAttributes {}

export const NumberFieldScrubAreaCursor = React.forwardRef<
  HTMLSpanElement,
  NumberFieldScrubAreaCursorProps
>(function NumberFieldScrubAreaCursor(props, ref) {
  return <span ref={ref} {...getNumberFieldScrubAreaCursorProps()} {...props} />;
});

NumberFieldScrubAreaCursor.displayName = 'NumberField.ScrubAreaCursor';

export const NumberField = {
  Root: NumberFieldRoot,
  Group: NumberFieldGroup,
  Input: NumberFieldInput,
  Decrement: NumberFieldDecrement,
  Increment: NumberFieldIncrement,
  ScrubArea: NumberFieldScrubArea,
  ScrubAreaCursor: NumberFieldScrubAreaCursor,
};
