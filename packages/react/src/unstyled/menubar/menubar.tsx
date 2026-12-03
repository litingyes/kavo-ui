/* oxlint-disable jsx-a11y/no-static-element-interactions -- role=menubar comes from the contract. */
import type { DataAttributes } from '@kavo-ui/core';
import { composeEventHandlers } from '@kavo-ui/core';
import { getMenubarRootProps, type MenubarOrientation } from '@kavo-ui/primitives';
import * as React from 'react';
import { useRovingFocus } from '../../runtime';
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
  MenuTrigger,
  type MenuTriggerProps,
} from '../menu';

export interface MenubarRootProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  orientation?: MenubarOrientation;
  loopFocus?: boolean;
}

export const MenubarRoot = React.forwardRef<HTMLDivElement, MenubarRootProps>(function MenubarRoot(
  { orientation = 'horizontal', loopFocus = true, onKeyDown, ...props },
  ref,
) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const mergedRef = React.useMemo(() => {
    return (node: HTMLDivElement | null) => {
      rootRef.current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    };
  }, [ref]);
  const roving = useRovingFocus({
    containerRef: rootRef,
    orientation,
    loop: loopFocus,
    selector: '[data-kavo-menu-trigger]',
  });

  return (
    <div
      ref={mergedRef}
      {...getMenubarRootProps(orientation)}
      onKeyDown={composeEventHandlers(onKeyDown, roving.onKeyDown)}
      {...props}
    />
  );
});

MenubarRoot.displayName = 'Menubar.Root';

export const MenubarTrigger = React.forwardRef<HTMLButtonElement, MenuTriggerProps>(
  function MenubarTrigger(props, ref) {
    return <MenuTrigger ref={ref} role="menuitem" {...props} />;
  },
);

MenubarTrigger.displayName = 'Menubar.Trigger';

export const Menubar = {
  Root: MenubarRoot,
  Menu: MenuRoot,
  Trigger: MenubarTrigger,
  Portal: MenuPortal,
  Positioner: MenuPositioner,
  Popup: MenuPopup,
  Item: MenuItem,
  LinkItem: MenuLinkItem,
  CheckboxItem: MenuCheckboxItem,
  RadioGroup: MenuRadioGroup,
  RadioItem: MenuRadioItem,
  Group: MenuGroup,
  GroupLabel: MenuGroupLabel,
  Separator: MenuSeparator,
  SubmenuRoot: MenuSubmenuRoot,
  SubmenuTrigger: MenuSubmenuTrigger,
};
