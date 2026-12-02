/* oxlint-disable jsx-a11y/no-static-element-interactions, jsx-a11y/anchor-has-content, jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-tabindex -- toolbar role, link children and roving tabIndex are supplied by the contract and composition. */
import type { DataAttributes } from '@kavo-ui/core';
import { composeEventHandlers } from '@kavo-ui/core';
import {
  getToolbarButtonProps,
  getToolbarGroupProps,
  getToolbarInputProps,
  getToolbarLinkProps,
  getToolbarRootProps,
  getToolbarSeparatorProps,
  isToolbarInputNavigationKey,
  type ToolbarOrientation,
  type ToolbarState,
} from '@kavo-ui/primitives';
import * as React from 'react';
import {
  useComposedRefs,
  useIsomorphicLayoutEffect,
  useRovingFocus,
  useStableId,
} from '../../runtime';
import { useDirection } from '../direction-provider';
import { ToolbarContext, useToolbarContext, type ToolbarContextValue } from './context';

export interface ToolbarRootProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  orientation?: ToolbarOrientation;
  disabled?: boolean;
  loopFocus?: boolean;
}

export const ToolbarRoot = React.forwardRef<HTMLDivElement, ToolbarRootProps>(function ToolbarRoot(
  { orientation = 'horizontal', disabled = false, loopFocus = false, onKeyDown, ...props },
  ref,
) {
  const dir = useDirection();
  const rootRef = React.useRef<HTMLDivElement>(null);
  const mergedRef = useComposedRefs(ref, rootRef);
  const [activeValue, setActiveValue] = React.useState<string>();
  const state = React.useMemo<ToolbarState>(
    () => ({ orientation, disabled }),
    [orientation, disabled],
  );

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-kavo-toolbar-item]'));
    if (activeValue && items.some((item) => item.dataset.value === activeValue)) return;
    const first = items.find(
      (item) => !item.hasAttribute('disabled') && item.getAttribute('aria-disabled') !== 'true',
    );
    setActiveValue(first?.dataset.value);
  });

  const roving = useRovingFocus({
    containerRef: rootRef,
    orientation,
    dir,
    loop: loopFocus,
    selector: '[data-kavo-toolbar-item]',
  });

  const context = React.useMemo<ToolbarContextValue>(
    () => ({ state, activeValue, setActiveValue }),
    [state, activeValue],
  );

  return (
    <ToolbarContext.Provider value={context}>
      <div
        ref={mergedRef}
        {...getToolbarRootProps(state)}
        onKeyDown={composeEventHandlers(onKeyDown, roving.onKeyDown)}
        {...props}
      />
    </ToolbarContext.Provider>
  );
});

ToolbarRoot.displayName = 'Toolbar.Root';

function useToolbarItemValue(): string {
  return useStableId();
}

export interface ToolbarButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>, DataAttributes {
  pressed?: boolean;
}

export const ToolbarButton = React.forwardRef<HTMLButtonElement, ToolbarButtonProps>(
  function ToolbarButton({ pressed, disabled = false, onClick, onFocus, ...props }, ref) {
    const { state, activeValue, setActiveValue } = useToolbarContext('Toolbar.Button');
    const value = useToolbarItemValue();
    const active = activeValue === value;

    return (
      <button
        ref={ref}
        {...getToolbarButtonProps(state, { value, pressed, disabled, active })}
        onClick={(event) => {
          onClick?.(event);
        }}
        onFocus={composeEventHandlers(onFocus, () => setActiveValue(value))}
        {...props}
      />
    );
  },
);

ToolbarButton.displayName = 'Toolbar.Button';

export interface ToolbarLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>, DataAttributes {
  disabled?: boolean;
}

export const ToolbarLink = React.forwardRef<HTMLAnchorElement, ToolbarLinkProps>(
  function ToolbarLink({ disabled = false, onClick, onFocus, ...props }, ref) {
    const { state, activeValue, setActiveValue } = useToolbarContext('Toolbar.Link');
    const value = useToolbarItemValue();
    const active = activeValue === value;
    const linkProps = getToolbarLinkProps(state, { value, disabled, active });

    return (
      <a
        ref={ref}
        {...linkProps}
        tabIndex={active && !state.disabled && !disabled ? 0 : -1}
        onClick={(event) => {
          if (state.disabled || disabled) {
            event.preventDefault();
            return;
          }
          onClick?.(event);
        }}
        onFocus={composeEventHandlers(onFocus, () => setActiveValue(value))}
        {...props}
      />
    );
  },
);

ToolbarLink.displayName = 'Toolbar.Link';

export interface ToolbarGroupProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const ToolbarGroup = React.forwardRef<HTMLDivElement, ToolbarGroupProps>(
  function ToolbarGroup(props, ref) {
    const { state } = useToolbarContext('Toolbar.Group');
    return <div ref={ref} {...getToolbarGroupProps(state)} {...props} />;
  },
);

ToolbarGroup.displayName = 'Toolbar.Group';

export interface ToolbarInputProps
  extends React.InputHTMLAttributes<HTMLInputElement>, DataAttributes {}

export const ToolbarInput = React.forwardRef<HTMLInputElement, ToolbarInputProps>(
  function ToolbarInput({ onKeyDown, disabled, ...props }, ref) {
    const { state } = useToolbarContext('Toolbar.Input');

    return (
      <input
        ref={ref}
        {...getToolbarInputProps(state)}
        disabled={disabled ?? state.disabled}
        onKeyDown={composeEventHandlers(onKeyDown, (event) => {
          if (isToolbarInputNavigationKey(event.key)) event.stopPropagation();
        })}
        {...props}
      />
    );
  },
);

ToolbarInput.displayName = 'Toolbar.Input';

export interface ToolbarSeparatorProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const ToolbarSeparator = React.forwardRef<HTMLDivElement, ToolbarSeparatorProps>(
  function ToolbarSeparator(props, ref) {
    const { state } = useToolbarContext('Toolbar.Separator');
    return <div ref={ref} {...getToolbarSeparatorProps(state)} {...props} />;
  },
);

ToolbarSeparator.displayName = 'Toolbar.Separator';

export const Toolbar = {
  Root: ToolbarRoot,
  Button: ToolbarButton,
  Link: ToolbarLink,
  Group: ToolbarGroup,
  Input: ToolbarInput,
  Separator: ToolbarSeparator,
};
