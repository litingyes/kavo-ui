import { Tooltip } from '@kavo-ui/react';

export function CopyLink() {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger>Copy link</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner>
          <Tooltip.Popup>Copy the current URL</Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}
