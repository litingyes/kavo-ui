import { Button, Card } from '@kavo-ui/react';
import * as React from 'react';

export function ProjectCard(): React.ReactElement {
  return (
    <Card.Root>
      <Card.Header>
        <Card.Title>Project Atlas</Card.Title>
        <Card.Description>Updated 12 minutes ago by Ada.</Card.Description>
      </Card.Header>
      <Card.Content>3 environments · 12 members · 98% uptime</Card.Content>
      <Card.Footer>
        <Button variant="ghost">Settings</Button>
        <Button>Open project</Button>
      </Card.Footer>
    </Card.Root>
  );
}
