/**
 * A read-only element reference. React's `RefObject` and Vue's `ref` both
 * satisfy this shape, which keeps the kernel framework-neutral.
 */
export interface ElementRef<T> {
  readonly current: T;
}
