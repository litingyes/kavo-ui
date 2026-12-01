import * as React from 'react';

/**
 * SSR-stable id. React's useId contains colons, which are awkward in CSS
 * selectors, so they are removed for DOM ids.
 */
export function useStableId(providedId?: string): string {
  const generated = React.useId();
  return providedId ?? generated.replaceAll(':', '');
}
