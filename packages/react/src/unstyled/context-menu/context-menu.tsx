import type { DataAttributes } from '@kavo-ui/core';
import { composeEventHandlers } from '@kavo-ui/core';
import { getContextMenuPositionerProps, getContextMenuTriggerProps } from '@kavo-ui/primitives';
import * as React from 'react';
import {
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuLinkItem,
  MenuPopup,
  MenuPortal,
  MenuPositioner,
  MenuRadioGroup,
  MenuRadioItem,
  MenuRoot,
  MenuSeparator,
  MenuSubmenuRoot,
  MenuSubmenuTrigger,
  useMenuContext,
  type MenuCheckboxItemProps,
  type MenuGroupLabelProps,
  type MenuGroupProps,
  type MenuItemProps,
  type MenuLinkItemProps,
  type MenuPopupProps,
  type MenuPortalProps,
  type MenuPositionerProps,
  type MenuRadioGroupProps,
  type MenuRadioItemProps,
  type MenuRootProps,
  type MenuSeparatorProps,
  type MenuSubmenuRootProps,
  type MenuSubmenuTriggerProps,
} from '../menu';
import { ContextMenuPointContext, useContextMenuPoint } from './context';

export type ContextMenuRootProps = MenuRootProps;

export function ContextMenuRoot({ children, ...props }: ContextMenuRootProps): React.ReactElement {
  const [point, setPoint] = React.useState<{ x: number; y: number } | null>(null);
  const pointContext = React.useMemo(() => ({ point, setPoint }), [point]);
  return (
    <ContextMenuPointContext.Provider value={pointContext}>
      <MenuRoot closeOnSelect {...props}>
        {children}
      </MenuRoot>
    </ContextMenuPointContext.Provider>
  );
}

export interface ContextMenuTriggerProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>, DataAttributes {}

export const ContextMenuTrigger = React.forwardRef<HTMLButtonElement, ContextMenuTriggerProps>(
  function ContextMenuTrigger({ onContextMenu, onKeyDown, ...props }, ref) {
    const { state, ids, setOpen, triggerRef } = useMenuContext('ContextMenu.Trigger');
    const { setPoint } = useContextMenuPoint('ContextMenu.Trigger');

    const openAt = (x: number, y: number) => {
      setPoint({ x, y });
      setOpen(true);
    };

    return (
      <button
        ref={(node) => {
          triggerRef.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) ref.current = node;
        }}
        {...getContextMenuTriggerProps(state, ids.popupId)}
        onContextMenu={composeEventHandlers(onContextMenu, (event) => {
          event.preventDefault();
          openAt(event.clientX, event.clientY);
        })}
        onKeyDown={composeEventHandlers(onKeyDown, (event) => {
          if (event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) {
            event.preventDefault();
            const rect = event.currentTarget.getBoundingClientRect();
            openAt(rect.left, rect.bottom);
          }
        })}
        {...props}
      />
    );
  },
);

ContextMenuTrigger.displayName = 'ContextMenu.Trigger';

export type ContextMenuPortalProps = MenuPortalProps;
export const ContextMenuPortal = MenuPortal;

export type ContextMenuPositionerProps = MenuPositionerProps;

export const ContextMenuPositioner = React.forwardRef<HTMLDivElement, ContextMenuPositionerProps>(
  function ContextMenuPositioner(
    { style, placement, sideOffset, alignOffset, collisionPadding, ...props },
    ref,
  ) {
    const { isSubmenu } = useMenuContext('ContextMenu.Positioner');
    const { point } = useContextMenuPoint('ContextMenu.Positioner');
    if (isSubmenu) {
      return (
        <MenuPositioner
          ref={ref}
          style={style}
          placement={placement}
          sideOffset={sideOffset}
          alignOffset={alignOffset}
          collisionPadding={collisionPadding}
          {...props}
        />
      );
    }
    if (!point) return null;
    return (
      <div
        ref={ref}
        {...getContextMenuPositionerProps(true)}
        style={{
          ...style,
          position: 'fixed',
          // Transform coordinates are viewport-physical; logical offsets flip in RTL.
          left: 0,
          top: 0,
          transform: `translate3d(${point.x}px, ${point.y}px, 0)`,
        }}
        {...props}
      />
    );
  },
);

ContextMenuPositioner.displayName = 'ContextMenu.Positioner';

export type ContextMenuPopupProps = MenuPopupProps;
export const ContextMenuPopup = MenuPopup;
export type ContextMenuItemProps = MenuItemProps;
export const ContextMenuItem = MenuItem;
export type ContextMenuLinkItemProps = MenuLinkItemProps;
export const ContextMenuLinkItem = MenuLinkItem;
export type ContextMenuCheckboxItemProps = MenuCheckboxItemProps;
export const ContextMenuCheckboxItem = MenuCheckboxItem;
export type ContextMenuRadioGroupProps = MenuRadioGroupProps;
export const ContextMenuRadioGroup = MenuRadioGroup;
export type ContextMenuRadioItemProps = MenuRadioItemProps;
export const ContextMenuRadioItem = MenuRadioItem;
export type ContextMenuGroupProps = MenuGroupProps;
export const ContextMenuGroup = MenuGroup;
export type ContextMenuGroupLabelProps = MenuGroupLabelProps;
export const ContextMenuGroupLabel = MenuGroupLabel;
export type ContextMenuSeparatorProps = MenuSeparatorProps;
export const ContextMenuSeparator = MenuSeparator;
export type ContextMenuSubmenuRootProps = MenuSubmenuRootProps;
export const ContextMenuSubmenuRoot = MenuSubmenuRoot;
export type ContextMenuSubmenuTriggerProps = MenuSubmenuTriggerProps;
export const ContextMenuSubmenuTrigger = MenuSubmenuTrigger;

export const ContextMenu = {
  Root: ContextMenuRoot,
  Trigger: ContextMenuTrigger,
  Portal: ContextMenuPortal,
  Positioner: ContextMenuPositioner,
  Popup: ContextMenuPopup,
  Item: ContextMenuItem,
  LinkItem: ContextMenuLinkItem,
  CheckboxItem: ContextMenuCheckboxItem,
  RadioGroup: ContextMenuRadioGroup,
  RadioItem: ContextMenuRadioItem,
  Group: ContextMenuGroup,
  GroupLabel: ContextMenuGroupLabel,
  Separator: ContextMenuSeparator,
  SubmenuRoot: ContextMenuSubmenuRoot,
  SubmenuTrigger: ContextMenuSubmenuTrigger,
};
