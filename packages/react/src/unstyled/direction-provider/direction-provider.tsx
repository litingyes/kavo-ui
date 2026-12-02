import type { Direction } from '@kavo-ui/core';
import * as React from 'react';

const DirectionContext = React.createContext<Direction | null>(null);

export interface DirectionProviderProps {
  /** Reading direction for descendant components. Defaults to the parent provider, then `ltr`. */
  direction?: Direction;
  children?: React.ReactNode;
}

/**
 * Provides reading direction to Kavo components that adapt behavior in RTL.
 * It does not render an element and does not change HTML/CSS direction; set
 * `dir` on your application root for layout.
 */
export function DirectionProvider({
  direction,
  children,
}: DirectionProviderProps): React.ReactElement {
  const parent = React.useContext(DirectionContext);
  const value = direction ?? parent ?? 'ltr';

  return <DirectionContext.Provider value={value}>{children}</DirectionContext.Provider>;
}

/** Read the current direction. Returns `ltr` when no provider is present. */
export function useDirection(): Direction {
  return React.useContext(DirectionContext) ?? 'ltr';
}

export { DirectionContext };
