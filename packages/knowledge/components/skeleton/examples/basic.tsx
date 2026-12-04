import { Skeleton } from '@kavo-ui/react';
import * as React from 'react';

export function ProfileSkeleton(): React.ReactElement {
  return (
    <output
      aria-label="Loading profile"
      style={{ display: 'flex', flexDirection: 'column', gap: 'var(--kavo-space-3)' }}
    >
      <Skeleton variant="circle" />
      <Skeleton />
      <Skeleton width="60%" />
    </output>
  );
}
