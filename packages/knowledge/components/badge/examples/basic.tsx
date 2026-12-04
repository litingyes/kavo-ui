import { Badge } from '@kavo-ui/react';
import * as React from 'react';

export function StatusBadges(): React.ReactElement {
  return (
    <div style={{ display: 'flex', gap: 'var(--kavo-space-2)' }}>
      <Badge dot variant="success">
        Operational
      </Badge>
      <Badge dot variant="warning">
        Degraded
      </Badge>
      <Badge dot variant="danger">
        Outage
      </Badge>
    </div>
  );
}
