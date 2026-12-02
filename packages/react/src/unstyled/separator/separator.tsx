/* oxlint-disable typescript/no-unsafe-type-assertion -- the ref follows the element selected by orientation. */
import type { DataAttributes } from '@kavo-ui/core';
import { getSeparatorProps, type SeparatorOrientation } from '@kavo-ui/primitives';
import * as React from 'react';

export interface SeparatorProps extends React.HTMLAttributes<HTMLElement>, DataAttributes {
  orientation?: SeparatorOrientation;
  decorative?: boolean;
}

export const Separator = React.forwardRef<HTMLElement, SeparatorProps>(function Separator(
  { orientation = 'horizontal', decorative = false, ...props },
  ref,
) {
  const partProps = getSeparatorProps({ orientation, decorative });

  if (orientation === 'horizontal') {
    return <hr ref={ref as React.Ref<HTMLHRElement>} {...partProps} {...props} />;
  }

  return <div ref={ref as React.Ref<HTMLDivElement>} {...partProps} {...props} />;
});

Separator.displayName = 'Separator';
