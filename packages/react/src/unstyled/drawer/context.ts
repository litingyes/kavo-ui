import type { DrawerSide } from '@kavo-ui/primitives';
import * as React from 'react';

export const DrawerSideContext = React.createContext<DrawerSide>('right');

export function useDrawerSide(): DrawerSide {
  return React.useContext(DrawerSideContext);
}
