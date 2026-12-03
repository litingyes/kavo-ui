import {
  MenubarRoot as PrimitiveMenubarRoot,
  MenubarTrigger as PrimitiveMenubarTrigger,
  type MenubarRootProps as PrimitiveMenubarRootProps,
} from '../../unstyled';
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
} from '../menu';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type MenubarRootProps = PrimitiveMenubarRootProps;

export const MenubarRoot = React.forwardRef<HTMLDivElement, MenubarRootProps>(function MenubarRoot(
  { className, ...props },
  ref,
) {
  return <PrimitiveMenubarRoot ref={ref} className={cx('kavo-menubar', className)} {...props} />;
});

MenubarRoot.displayName = 'Menubar.Root';

export const Menubar = {
  Root: MenubarRoot,
  Menu: MenuRoot,
  Trigger: PrimitiveMenubarTrigger,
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
