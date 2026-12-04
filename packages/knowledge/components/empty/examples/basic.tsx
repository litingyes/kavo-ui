import { Button, Empty } from '@kavo-ui/react';
import * as React from 'react';

export function NoResults(): React.ReactElement {
  return (
    <Empty.Root announce>
      <Empty.Title>No members match “designer”</Empty.Title>
      <Empty.Description>Remove the filter to see everyone in the workspace.</Empty.Description>
      <Empty.Actions>
        <Button variant="ghost">Clear filter</Button>
      </Empty.Actions>
    </Empty.Root>
  );
}
