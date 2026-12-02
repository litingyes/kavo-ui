import { PreviewCard } from '@kavo-ui/react';

export function ProfilePreview() {
  return (
    <PreviewCard.Root>
      <PreviewCard.Trigger>Ada Lovelace</PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner>
          <PreviewCard.Popup>
            <PreviewCard.Title>Ada Lovelace</PreviewCard.Title>
            <PreviewCard.Description>Mathematician and writer.</PreviewCard.Description>
          </PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  );
}
