/* oxlint-disable jsx-a11y/no-static-element-interactions, jsx-a11y/heading-has-content -- role toolbar/heading content come from the contract and React children. */
import type { DataAttributes } from '@kavo-ui/core';
import { composeEventHandlers } from '@kavo-ui/core';
import {
  getAccordionHeaderProps,
  getAccordionIds,
  getAccordionItemProps,
  getAccordionPanelProps,
  getAccordionRootProps,
  getAccordionTriggerProps,
  isAccordionItemOpen,
  type AccordionOrientation,
  type AccordionState,
} from '@kavo-ui/primitives';
import * as React from 'react';
import { useDirection } from '../direction-provider';
import {
  useComposedRefs,
  useControllableState,
  useIsomorphicLayoutEffect,
  usePresence,
  useRovingFocus,
  useStableId,
} from '../../runtime';
import {
  AccordionContext,
  AccordionItemContext,
  useAccordionContext,
  useAccordionItemContext,
  type AccordionContextValue,
  type AccordionItemContextValue,
} from './context';

function normalizeValue(value: string | string[] | undefined, multiple: boolean): string[] {
  if (value === undefined) return [];
  const list = Array.isArray(value) ? value : value.length > 0 ? [value] : [];
  return multiple ? list : list.slice(0, 1);
}

export interface AccordionRootProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'>, DataAttributes {
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  multiple?: boolean;
  disabled?: boolean;
  orientation?: AccordionOrientation;
  loopFocus?: boolean;
  keepMounted?: boolean;
  hiddenUntilFound?: boolean;
}

export const AccordionRoot = React.forwardRef<HTMLDivElement, AccordionRootProps>(
  function AccordionRoot(
    {
      value,
      defaultValue,
      onValueChange,
      multiple = false,
      disabled = false,
      orientation = 'vertical',
      loopFocus = false,
      keepMounted = false,
      hiddenUntilFound = false,
      onKeyDown,
      ...props
    },
    ref,
  ) {
    const dir = useDirection();
    const rootRef = React.useRef<HTMLDivElement>(null);
    const mergedRef = useComposedRefs(ref, rootRef);
    const [values, setValues] = useControllableState({
      value: value === undefined ? undefined : normalizeValue(value, multiple),
      defaultValue: normalizeValue(defaultValue, multiple),
      onChange: (next) => onValueChange?.(multiple ? next : (next[0] ?? '')),
      name: 'Accordion',
    });
    const state = React.useMemo<AccordionState>(
      () => ({ values, multiple, disabled, orientation }),
      [values, multiple, disabled, orientation],
    );

    const toggleValue = React.useCallback(
      (itemValue: string, open: boolean) => {
        setValues((previous) => {
          if (!open) return previous.filter((current) => current !== itemValue);
          if (!multiple) return [itemValue];
          return previous.includes(itemValue) ? previous : [...previous, itemValue];
        });
      },
      [multiple, setValues],
    );

    const roving = useRovingFocus({
      containerRef: rootRef,
      orientation: orientation === 'vertical' ? 'vertical' : 'horizontal',
      dir,
      loop: loopFocus,
      selector: '[data-kavo-accordion-trigger]',
    });

    const context = React.useMemo<AccordionContextValue>(
      () => ({ state, toggleValue, keepMounted, hiddenUntilFound }),
      [state, toggleValue, keepMounted, hiddenUntilFound],
    );

    return (
      <AccordionContext.Provider value={context}>
        <div
          ref={mergedRef}
          {...getAccordionRootProps(state)}
          onKeyDown={composeEventHandlers(onKeyDown, roving.onKeyDown)}
          {...props}
        />
      </AccordionContext.Provider>
    );
  },
);

AccordionRoot.displayName = 'Accordion.Root';

export interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  value: string;
  disabled?: boolean;
}

export const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  function AccordionItem({ value, disabled = false, ...props }, ref) {
    const { state } = useAccordionContext('Accordion.Item');
    const baseId = useStableId();
    const ids = React.useMemo(() => getAccordionIds(baseId, value), [baseId, value]);
    const open = isAccordionItemOpen(state.values, value);

    const context = React.useMemo<AccordionItemContextValue>(
      () => ({ value, disabled, open, ids }),
      [value, disabled, open, ids],
    );

    return (
      <AccordionItemContext.Provider value={context}>
        <div ref={ref} {...getAccordionItemProps(state, value, disabled)} {...props} />
      </AccordionItemContext.Provider>
    );
  },
);

AccordionItem.displayName = 'Accordion.Item';

export interface AccordionHeaderProps
  extends React.HTMLAttributes<HTMLHeadingElement>, DataAttributes {}

export const AccordionHeader = React.forwardRef<HTMLHeadingElement, AccordionHeaderProps>(
  function AccordionHeader(props, ref) {
    return <h3 ref={ref} {...getAccordionHeaderProps()} {...props} />;
  },
);

AccordionHeader.displayName = 'Accordion.Header';

export interface AccordionTriggerProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>, DataAttributes {}

export const AccordionTrigger = React.forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  function AccordionTrigger({ onClick, children, ...props }, ref) {
    const { state, toggleValue } = useAccordionContext('Accordion.Trigger');
    const item = useAccordionItemContext('Accordion.Trigger');

    return (
      <button
        ref={ref}
        {...getAccordionTriggerProps(state, item.value, item.ids, item.disabled)}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented) return;
          toggleValue(item.value, !item.open);
        }}
        {...props}
      >
        {children}
      </button>
    );
  },
);

AccordionTrigger.displayName = 'Accordion.Trigger';

export interface AccordionPanelProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const AccordionPanel = React.forwardRef<HTMLDivElement, AccordionPanelProps>(
  function AccordionPanel(props, ref) {
    const { state, keepMounted, hiddenUntilFound } = useAccordionContext('Accordion.Panel');
    const item = useAccordionItemContext('Accordion.Panel');
    const panelRef = React.useRef<HTMLDivElement>(null);
    const mergedRef = useComposedRefs(ref, panelRef);
    const [present, setPresent] = React.useState(item.open);

    React.useEffect(() => {
      if (item.open) setPresent(true);
    }, [item.open]);

    usePresence({
      open: item.open,
      nodeRef: panelRef,
      onExitComplete: () => setPresent(false),
    });

    const hidden = !item.open && !present;

    useIsomorphicLayoutEffect(() => {
      const panel = panelRef.current;
      if (!panel) return;
      if (hidden && hiddenUntilFound) {
        panel.setAttribute('hidden', 'until-found');
      } else if (hidden) {
        panel.setAttribute('hidden', '');
      } else {
        panel.removeAttribute('hidden');
      }
    }, [hidden, hiddenUntilFound]);

    const visible = item.open || present;
    if (!visible && !keepMounted && !hiddenUntilFound) return null;

    const panelProps = getAccordionPanelProps(state, item.value, item.ids, {
      hidden,
      hiddenUntilFound,
    });
    const { hidden: contractHidden, ...restPanelProps } = panelProps;

    return (
      <div
        ref={mergedRef}
        {...restPanelProps}
        hidden={contractHidden === true ? true : undefined}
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
