/** The minimum surface a composed handler needs from a framework's event. */
export interface EventLike {
  defaultPrevented: boolean;
}

/** The minimum surface a keyboard controller needs. */
export interface KeyboardLike extends EventLike {
  key: string;
  shiftKey: boolean;
  ctrlKey?: boolean;
  metaKey?: boolean;
  altKey?: boolean;
  target: EventTarget | null;
  preventDefault(): void;
}
