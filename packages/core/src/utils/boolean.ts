/** Boolean OR across optional flags. `undefined` never overrides a true value. */
export function someTrue(...values: Array<boolean | null | undefined>): boolean {
  return values.some(Boolean);
}
