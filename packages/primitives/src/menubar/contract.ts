export type MenubarOrientation = 'horizontal' | 'vertical';

export interface MenubarRootPartProps {
  role: 'menubar';
  'aria-orientation'?: 'vertical';
  'data-kavo-menubar': '';
  'data-orientation': MenubarOrientation;
}

export function getMenubarRootProps(
  orientation: MenubarOrientation = 'horizontal',
): MenubarRootPartProps {
  return {
    role: 'menubar',
    'aria-orientation': orientation === 'vertical' ? 'vertical' : undefined,
    'data-kavo-menubar': '',
    'data-orientation': orientation,
  };
}
