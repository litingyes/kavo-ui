import type { EventLike } from '@kavo-ui/core';

export type { EventLike, KeyboardLike } from '@kavo-ui/core';

/**
 * The minimum click surface. Typed structurally so both a native `MouseEvent`
 * and React's synthetic event satisfy it.
 */
export interface PointerLike extends EventLike {
  target: EventTarget | null;
  preventDefault(): void;
}
