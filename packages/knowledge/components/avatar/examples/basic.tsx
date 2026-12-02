import { Avatar } from '@kavo-ui/react';

export function Person() {
  return (
    <Avatar.Root>
      <Avatar.Image alt="Ada Lovelace" src="/ada.png" />
      <Avatar.Fallback>AL</Avatar.Fallback>
    </Avatar.Root>
  );
}
