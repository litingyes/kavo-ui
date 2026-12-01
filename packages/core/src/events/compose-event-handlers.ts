import type { EventLike } from '../types/event-like';

export type { EventLike };

export type EventHandler<E> = (event: E) => void;

export interface ComposeEventHandlersOptions {
  checkForDefaultPrevented?: boolean;
}

/**
 * Run the consumer handler first, then the internal handler unless the consumer
 * prevented the default action.
 */
export function composeEventHandlers<E extends EventLike>(
  theirHandler: EventHandler<E> | undefined,
  ourHandler: EventHandler<E> | undefined,
  options: ComposeEventHandlersOptions = {},
): EventHandler<E> {
  const { checkForDefaultPrevented = true } = options;

  return (event: E) => {
    theirHandler?.(event);
    if (checkForDefaultPrevented && event.defaultPrevented) return;
    ourHandler?.(event);
  };
}
