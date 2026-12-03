/* oxlint-disable jsx-a11y/no-static-element-interactions, react/refs -- the menuitem role and nested-menu relationships come from the contract; the parent popup owns roving focus. */
import type { DataAttributes } from '@kavo-ui/core';
import { composeEventHandlers, someTrue } from '@kavo-ui/core';
import { getMenuIds, getMenuSubmenuTriggerProps, type MenuState } from '@kavo-ui/primitives';
import * as React from 'react';
import { useComposedRefs, useControllableState, useStableId } from '../../runtime';
import {
  MenuContext,
  MenuSubmenuGroupContext,
  MenuSubmenuInteractionContext,
  useMenuContext,
  type MenuContextValue,
  type MenuSubmenuInteractionValue,
} from './context';

export interface MenuSubmenuRootProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  closeOnSelect?: boolean;
  closeParentOnEsc?: boolean;
  children?: React.ReactNode;
}

const DEFAULT_CLOSE_DELAY = 100;

type MenuSetOpen = (next: boolean | ((previous: boolean) => boolean)) => void;

function useSubmenuHover(setOpen: MenuSetOpen): MenuSubmenuInteractionValue {
  const closeTimerRef = React.useRef<number | null>(null);
  const closeDelayRef = React.useRef(DEFAULT_CLOSE_DELAY);
  const hoverOpenedRef = React.useRef(false);
  const cancelHoverClose = React.useCallback(() => {
    if (closeTimerRef.current === null) return;
    window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = null;
  }, []);
  const scheduleHoverClose = React.useCallback(
    (delay?: number) => {
      if (!hoverOpenedRef.current) return;
      if (delay !== undefined) closeDelayRef.current = delay;
      cancelHoverClose();
      closeTimerRef.current = window.setTimeout(() => {
        closeTimerRef.current = null;
        setOpen(false);
      }, closeDelayRef.current);
    },
    [cancelHoverClose, setOpen],
  );
  React.useEffect(() => () => cancelHoverClose(), [cancelHoverClose]);

  const openFromHover = React.useCallback(() => {
    hoverOpenedRef.current = true;
    cancelHoverClose();
    setOpen(true);
  }, [cancelHoverClose, setOpen]);
  const openFromInteraction = React.useCallback(() => {
    hoverOpenedRef.current = false;
    cancelHoverClose();
    setOpen(true);
  }, [cancelHoverClose, setOpen]);
  const toggleFromInteraction = React.useCallback(() => {
    hoverOpenedRef.current = false;
    cancelHoverClose();
    setOpen((current) => !current);
  }, [cancelHoverClose, setOpen]);

  return React.useMemo<MenuSubmenuInteractionValue>(
    () => ({
      openFromHover,
      openFromInteraction,
      toggleFromInteraction,
      cancelHoverClose,
      scheduleHoverClose,
    }),
    [
      openFromHover,
      openFromInteraction,
      toggleFromInteraction,
      cancelHoverClose,
      scheduleHoverClose,
    ],
  );
}

function focusAfterClose(
  target: React.RefObject<HTMLElement | null>,
  container: React.RefObject<HTMLElement | null>,
): void {
  queueMicrotask(() => {
    if (container.current?.isConnected) return;
    target.current?.focus({ preventScroll: true });
  });
}

export function MenuSubmenuRoot({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  closeOnSelect,
  closeParentOnEsc = false,
  children,
}: MenuSubmenuRootProps): React.ReactElement {
  const parent = useMenuContext('Menu.SubmenuRoot');
  const [open, setOpen] = useControllableState({
    value: controlledOpen,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
    name: 'Menu.SubmenuRoot',
  });
  const triggerRef = React.useRef<HTMLDivElement>(null);
  const popupRef = React.useRef<HTMLDivElement>(null);
  const suppressFocusRestoreRef = React.useRef(false);
  const baseId = useStableId();
  const ids = React.useMemo(() => getMenuIds(baseId), [baseId]);
  const resolvedDisabled = someTrue(parent.state.disabled, disabled);
  const state = React.useMemo<MenuState>(
    () => ({ open, disabled: resolvedDisabled }),
    [open, resolvedDisabled],
  );
  const resolvedCloseOnSelect = closeOnSelect ?? parent.closeOnSelect;
  const root = parent.root;
  const closeMenu = React.useCallback(() => {
    root.close();
    focusAfterClose(root.triggerRef, root.popupRef);
  }, [root]);
  const context = React.useMemo<MenuContextValue>(
    () => ({
      state,
      ids,
      setOpen,
      closeMenu,
      triggerRef,
      popupRef,
      closeOnSelect: resolvedCloseOnSelect,
      closeParentOnEsc,
      isSubmenu: true,
      parent,
      root,
      suppressFocusRestoreRef,
    }),
    [state, ids, setOpen, closeMenu, resolvedCloseOnSelect, closeParentOnEsc, parent, root],
  );
  const interaction = useSubmenuHover(setOpen);

  const group = React.useContext(MenuSubmenuGroupContext);
  React.useEffect(() => {
    if (!group) return;
    return group.register(baseId, () => {
      suppressFocusRestoreRef.current = true;
      setOpen(false);
    });
  }, [group, baseId, setOpen]);
  React.useEffect(() => {
    if (!open) return;
    group?.notifyOpen(baseId);
  }, [open, baseId, group]);
  React.useEffect(() => {
    if (open) suppressFocusRestoreRef.current = false;
  }, [open]);

  return (
    <MenuContext.Provider value={context}>
      <MenuSubmenuInteractionContext.Provider value={interaction}>
        {children}
      </MenuSubmenuInteractionContext.Provider>
    </MenuContext.Provider>
  );
}

export interface MenuSubmenuTriggerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onClick'>, DataAttributes {
  disabled?: boolean;
  openOnHover?: boolean;
  delay?: number;
  closeDelay?: number;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

export const MenuSubmenuTrigger = React.forwardRef<HTMLDivElement, MenuSubmenuTriggerProps>(
  function MenuSubmenuTrigger(
    {
      disabled = false,
      openOnHover = true,
      delay = 100,
      closeDelay = DEFAULT_CLOSE_DELAY,
      onClick,
      onKeyDown,
      onPointerEnter,
      onPointerLeave,
      ...props
    },
    ref,
  ) {
    const menu = useMenuContext('Menu.SubmenuTrigger');
    const interaction = React.useContext(MenuSubmenuInteractionContext);
    const mergedRef = useComposedRefs(ref, menu.triggerRef);
    const resolvedDisabled = someTrue(menu.state.disabled, disabled);
    const openTimerRef = React.useRef<number | null>(null);
    const clearOpenTimer = React.useCallback(() => {
      if (openTimerRef.current === null) return;
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }, []);
    React.useEffect(() => () => clearOpenTimer(), [clearOpenTimer]);

    return (
      <div
        ref={mergedRef}
        {...getMenuSubmenuTriggerProps(
          { open: menu.state.open, disabled: resolvedDisabled },
          menu.ids,
          menu.state.open,
        )}
        onClick={composeEventHandlers(onClick, (event) => {
          clearOpenTimer();
          if (event.defaultPrevented || resolvedDisabled) return;
          interaction?.toggleFromInteraction();
        })}
        onKeyDown={composeEventHandlers(onKeyDown, (event) => {
          if (event.defaultPrevented || resolvedDisabled) return;
          if (event.key !== 'Enter' && event.key !== ' ') return;
          event.preventDefault();
          clearOpenTimer();
          interaction?.openFromInteraction();
        })}
        onPointerEnter={composeEventHandlers(onPointerEnter, () => {
          if (!openOnHover || resolvedDisabled) return;
          interaction?.cancelHoverClose();
          clearOpenTimer();
          if (menu.state.open) return;
          openTimerRef.current = window.setTimeout(() => {
            openTimerRef.current = null;
            interaction?.openFromHover();
          }, delay);
        })}
        onPointerLeave={composeEventHandlers(onPointerLeave, () => {
          clearOpenTimer();
          if (!openOnHover || resolvedDisabled) return;
          interaction?.scheduleHoverClose(closeDelay);
        })}
        {...props}
      />
    );
  },
);

MenuSubmenuTrigger.displayName = 'Menu.SubmenuTrigger';
