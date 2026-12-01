/**
 * Allows stable data attributes (data-variant, data-size, ...) on component
 * props without leaking them into the public API as named props.
 */
export interface DataAttributes {
  [key: `data-${string}`]: string | number | boolean | undefined;
}
