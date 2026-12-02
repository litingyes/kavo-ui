import { ScrollArea } from '@kavo-ui/react';

export function ReleaseNotes() {
  return (
    <ScrollArea.Root style={{ height: 240, width: 360 }}>
      <ScrollArea.Viewport aria-label="Release notes">
        <ScrollArea.Content>Long content</ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="vertical" />
      <ScrollArea.Corner />
    </ScrollArea.Root>
  );
}
