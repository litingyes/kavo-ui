/**
 * Turn a framework-generated id into a DOM id. React's `useId` and Vue's
 * `useId` may contain characters such as `:` that are awkward inside CSS
 * selectors and ARIA idrefs.
 */
export function toDomId(generatedId: string, providedId?: string): string {
  return providedId ?? generatedId.replaceAll(':', '');
}

/**
 * Keep an id derived from a user-supplied value safe for `id`, `htmlFor` and
 * `aria-controls`. Anything outside `[a-zA-Z0-9_-]` becomes `-`.
 */
export function sanitizeIdPart(value: string): string {
  return value.replaceAll(/[^a-zA-Z0-9_-]/gu, '-');
}
