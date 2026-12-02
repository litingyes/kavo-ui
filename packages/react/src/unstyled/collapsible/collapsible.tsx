import type { DataAttributes } from '@kavo-ui/core';
import {
  getCollapsibleIds,
  getCollapsiblePanelProps,
  getCollapsibleRootProps,
  getCollapsibleTriggerProps,
  type CollapsibleState,
} from '@kavo-ui/primitives';
import * as React from 'react';
import {
  useComposedRefs,
  useControllableState,
  useIsomorphicLayoutEffect,
  usePresence,
  useStableId,
} from '../../runtime';
import { CollapsibleContext, useCollapsibleContext, type CollapsibleContextValue } from './context';

export interface CollapsibleRootProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'>, DataAttributes {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  keepMounted?: boolean;
  hiddenUntilFound?: boolean;
}

export const CollapsibleRoot = React.forwardRef<HTMLDivElement, CollapsibleRootProps>(
  function CollapsibleRoot(
    {
      open,
      defaultOpen = false,
      onOpenChange,
      disabled = false,
      keepMounted = false,
      hiddenUntilFound = false,
      ...props
    },
    ref,
  ) {
    const [currentOpen, setOpen] = useControllableState({
      value: open,
      defaultValue: defaultOpen,
      onChange: onOpenChange,
      name: 'Collapsible',
    });
    const baseId = useStableId();
    const ids = React.useMemo(() => getCollapsibleIds(baseId), [baseId]);
    const state = React.useMemo<CollapsibleState>(
      () => ({ open: currentOpen, disabled }),
      [currentOpen, disabled],
    );

    const context = React.useMemo<CollapsibleContextValue>(
      () => ({ state, setOpen, ids, keepMounted, hiddenUntilFound }),
      [state, setOpen, ids, keepMounted, hiddenUntilFound],
    );

    return (
      <CollapsibleContext.Provider value={context}>
        <div ref={ref} {...getCollapsibleRootProps(state)} {...props} />
      </CollapsibleContext.Provider>
    );
  },
);

CollapsibleRoot.displayName = 'Collapsible.Root';

export interface CollapsibleTriggerProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>, DataAttributes {}

export const CollapsibleTrigger = React.forwardRef<HTMLButtonElement, CollapsibleTriggerProps>(
  function CollapsibleTrigger({ onClick, children, ...props }, ref) {
    const { state, setOpen, ids } = useCollapsibleContext('Collapsible.Trigger');

    return (
      <button
        ref={ref}
        {...getCollapsibleTriggerProps(state, ids)}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented) return;
          setOpen(!state.open);
        }}
        {...props}
      >
        {children}
      </button>
    );
  },
);

CollapsibleTrigger.displayName = 'Collapsible.Trigger';

export interface CollapsiblePanelProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const CollapsiblePanel = React.forwardRef<HTMLDivElement, CollapsiblePanelProps>(
  function CollapsiblePanel(props, ref) {
    const { state, ids, keepMounted, hiddenUntilFound } =
      useCollapsibleContext('Collapsible.Panel');
    const panelRef = React.useRef<HTMLDivElement>(null);
    const mergedRef = useComposedRefs(ref, panelRef);
    const [present, setPresent] = React.useState(state.open);

    React.useEffect(() => {
      if (state.open) setPresent(true);
    }, [state.open]);

    usePresence({
      open: state.open,
      nodeRef: panelRef,
      onExitComplete: () => setPresent(false),
    });

    const hidden = !state.open && !present;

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

    const visible = state.open || present;
    if (!visible && !keepMounted && !hiddenUntilFound) return null;

    const panelProps = getCollapsiblePanelProps(state, ids, { hidden, hiddenUntilFound });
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

CollapsiblePanel.displayName = 'Collapsible.Panel';

export const Collapsible = {
  Root: CollapsibleRoot,
  Trigger: CollapsibleTrigger,
  Panel: CollapsiblePanel,
};
